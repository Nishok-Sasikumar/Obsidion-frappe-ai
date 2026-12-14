frappe.ui.form.on("Sales Order", {
	refresh(frm) {
		if (!frm.is_new()) frm.add_custom_button(__("Transaction Replay"), () => open_replay(frm.doc.name));
	},
});

async function open_replay(name) {
	let timer, closed = false;
	const dialog = new frappe.ui.Dialog({
		title: __("Obsidion Time Machine · Business Journey Replay"), size: "extra-large",
		fields: [{fieldtype: "HTML", fieldname: "player"}],
		onhide() { closed = true; clearInterval(timer); },
	});
	const panel = dialog.fields_dict.player.$wrapper;
	dialog.$wrapper.one("hidden.bs.modal", () => dialog.$wrapper.remove());
	panel.text(__("Reading linked documents…"));
	dialog.show();
	try {
		const {message: data} = await frappe.call({method: "obsidian.transaction_replay.get_replay", args: {sales_order: name}});
		if (!closed) render(data);
	} catch {
		if (!closed) panel.text(__("Replay unavailable. Check document access or try again."));
	}

	function render({nodes, edges, events, summary}) {
		const esc = frappe.utils.escape_html;
		const types = {
			"Sales Order": ["shopping-cart", "Customer order recorded.", "Customer order confirmed."],
			"Stock Reservation Entry": ["package", "A stock reservation record was opened for the order.", "The stock reservation was confirmed."],
			"Delivery Note": ["truck", "A delivery record was opened.", "Dispatch recorded on the submitted delivery note."],
			"Sales Invoice": ["file-text", "An invoice record was opened.", "Customer billing recorded on the submitted invoice."],
			"Payment Entry": ["credit-card", "A payment record was opened.", "Payment recorded on the submitted entry."],
		};
		const controls = [["restart", "Restart"], ["prev", "Previous"], ["play", "Play"], ["next", "Next"]];
		const stages = {"Sales Order":"Order", "Stock Reservation Entry":"Reservation", "Delivery Note":"Delivery", "Sales Invoice":"Billing", "Payment Entry":"Payment"};
		const ordered = [...new Set(events.map(([, id]) => id))];
		const order = nodes[0], status = n => n.status || ["Draft", "Submitted", "Cancelled"][n.docstatus];
		const statusTone = value => /cancel|return|credit|overdue|unpaid|hold|reject/i.test(value || "") ? "red"
			: /draft|to deliver|to bill|pending|partial|issued/i.test(value || "") ? "orange"
			: /completed|paid|closed|delivered|reserved/i.test(value || "") ? "green" : "blue";
		const formatTime = time => moment(time).format("DD MMM YYYY, hh:mm A");
		const title = n => n.is_return ? (n.type === "Sales Invoice" ? "Credit note" : "Delivery return") : n.type;
		const kind = n => n.docstatus === 2 ? "Cancelled" : n.is_return ? (n.type === "Sales Invoice" ? "Credit note" : "Return") : n.type === "Delivery Note" ? "Outgoing delivery" : n.type === "Sales Invoice" ? "Invoice" : "";
		const eventName = ([, id, label]) => `${title(nodes[id])} ${{"Document created":"created", "Submission recorded":"submitted", "Cancellation recorded":"cancelled"}[label] || label}`;
		const reference = id => `<button class="btn btn-default btn-xs" data-node="${id}">${esc(nodes[id].name)}</button>`;
		const pending = summary["Pending delivery"], units = pending.split(" · ").map(parseFloat);
		const reservations = nodes.filter(n => n.type === "Stock Reservation Entry");
		const invoices = nodes.filter(n => n.type === "Sales Invoice" && n.docstatus === 1 && !n.is_return);
		const credits = nodes.filter(n => n.type === "Sales Invoice" && n.docstatus === 1 && n.is_return);
		const returns = nodes.filter(n => n.type === "Delivery Note" && n.docstatus === 1 && n.is_return);
		const payments = nodes.filter(n => n.type === "Payment Entry" && n.docstatus === 1);
		const unpaid = invoices.filter(n => parseFloat(n.facts.Outstanding) > 0);
		const insights = [];
		if (units.some(n => n > 0)) insights.push(`Delivery pending: ${pending}`);
		else if (units.every(n => n === 0) && ["Completed", "To Bill"].includes(order.status)) insights.push("All ordered products delivered");
		if (returns.length) insights.push("Delivery was reversed through a return");
		if (credits.length) insights.push("A credit note reverses part of the billing");
		if (["To Bill", "To Deliver and Bill"].includes(order.status)) insights.push("Billing pending");
		if (!invoices.length) insights.push("No linked Sales Invoice is visible to you");
		if (unpaid.length) insights.push(unpaid.length === 1 ? "Payment pending against a submitted invoice" : "Payment pending against submitted invoices");
		if (credits.length && !unpaid.length) insights.push("Credit note present; review invoice balances before treating the order as fully settled");
		if (reservations.length) insights.push(reservations.every(n => n.docstatus === 2)
			? "Stock reservation cancelled" : `${reservations.filter(n => n.docstatus === 2).length} of ${reservations.length} reservations cancelled`);
		if (!insights.length) insights.push(`Current order status: ${status(order)}`);
		let cursor = 0, selected = events[0][1];
		const facts = pairs => pairs.map(([label, value]) =>
			`<div><small>${esc(__(label))}</small><b>${esc(value)}</b></div>`).join("");
		function stageMeta(type) {
			const ids = ordered.filter(id => nodes[id].type === type), docs = ids.map(id => nodes[id]);
			const submitted = docs.filter(n => n.docstatus === 1), cancelled = docs.filter(n => n.docstatus === 2);
			const late = units.some(n => n > 0);
			let label = "No linked document", color = "gray", note = "No linked document is visible for this stage.";
			if (docs.length) {
				note = `${ids.length} linked document${ids.length > 1 ? "s" : ""} visible.`;
				if (type === "Sales Order") {
					label = status(order); color = statusTone(label); note = "Original sales order.";
				} else if (type === "Stock Reservation Entry") {
					if (submitted.length) { label = "Reserved"; color = "green"; note = "Stock was reserved for this order."; }
					else if (cancelled.length === docs.length) { label = "Cancelled"; color = "red"; note = "Reservation was cancelled; this stage may not apply now."; }
					else { label = "Draft"; color = "orange"; note = "Reservation record exists but is not submitted."; }
					if (cancelled.length && submitted.length) { label = "Partially cancelled"; color = "orange"; note = "Some reservations were cancelled."; }
				} else if (type === "Delivery Note") {
					if (returns.length) { label = "Return recorded"; color = "red"; note = "A submitted return reversed delivered goods."; }
					else if (submitted.length) { label = late ? "Partially delivered" : "Delivered"; color = late ? "orange" : "green"; note = late ? "Some quantity is still pending delivery." : "Submitted delivery is recorded."; }
					else if (cancelled.length === docs.length) { label = "Cancelled"; color = "red"; note = "Delivery documents were cancelled."; }
					else { label = "Draft"; color = "orange"; note = "Delivery record exists but is not submitted."; }
				} else if (type === "Sales Invoice") {
					if (credits.length) { label = unpaid.length ? "Credit note / balance due" : "Credit note issued"; color = unpaid.length ? "orange" : "red"; note = unpaid.length ? "A credit note exists and an invoice balance is still due." : "A credit note was issued; review balances before treating as fully settled."; }
					else if (submitted.length) { label = unpaid.length ? "Balance due" : "Invoiced"; color = unpaid.length ? "orange" : "green"; note = unpaid.length ? "At least one submitted invoice has an outstanding balance." : "Submitted invoice is recorded."; }
					else if (cancelled.length === docs.length) { label = "Cancelled"; color = "red"; note = "Invoice documents were cancelled."; }
					else { label = "Draft"; color = "orange"; note = "Invoice record exists but is not submitted."; }
				} else if (type === "Payment Entry") {
					if (submitted.length) { label = credits.length ? "Payment recorded / credit note" : "Payment recorded"; color = unpaid.length ? "orange" : "green"; note = credits.length ? "Payment is recorded; a credit note also affects balances." : (unpaid.length ? "Payment recorded, but invoice balance is still due." : "Submitted payment is recorded."); }
					else if (cancelled.length === docs.length) { label = "Cancelled"; color = "red"; note = "Payment documents were cancelled."; }
					else { label = "Draft"; color = "orange"; note = "Payment record exists but is not submitted."; }
				}
			} else if (type === "Payment Entry" && invoices.length) {
				label = unpaid.length ? "Payment pending" : (credits.length ? "No payment entry / credit note" : "No payment entry");
				color = unpaid.length ? "orange" : "green";
				note = unpaid.length ? "Submitted invoice exists but no full payment is visible." : (credits.length ? "No payment entry is linked; a credit note affects the balance." : "No linked payment entry is visible; invoice shows no outstanding balance.");
			} else if (type === "Stock Reservation Entry") {
				note = "No reservation is linked. This stage may not apply to this order.";
			} else if (type === "Delivery Note") {
				note = late ? "No delivery document is visible yet." : "No delivery document is linked.";
			} else if (type === "Sales Invoice") {
				note = "No linked Sales Invoice is visible to you.";
			}
			return {ids, docs, label, color, note};
		}
		function stage(type) {
			const meta = stageMeta(type);
			const chips = meta.ids.map(id => {
				const n = nodes[id], reversed = n.is_return || n.docstatus === 2, tag = kind(n);
				return `<button class="track-node ${reversed ? "is-reversed" : ""}" data-node="${id}" aria-pressed="false">
					<div class="chip-head"><small class="kind">${esc(tag || title(n))}</small>${n.docstatus === 2 ? '<small class="reversed">Cancelled</small>' : ""}</div>
					<b>${esc(n.name)}</b><small class="phase"></small></button>`;
			});
			return `<section class="lane" data-stage="${stages[type]}"><h5>${frappe.utils.icon(types[type][0], "sm")} ${stages[type]} <small>${meta.ids.length}</small></h5>
				<span class="indicator-pill ${meta.color}">${esc(meta.label)}</span><small class="lane-note">${esc(meta.note)}</small>${chips.join("") || '<div class="empty">No linked document</div>'}</section>`;
		}
		panel.html(`<section class="ob-replay">
			<style>
			.ob-replay {--accent:var(--blue-500); color:var(--text-color); line-height:1.35}
			.ob-replay h4,.ob-replay h5 {margin:0;font-size:1rem}
			.ob-replay small {display:block;color:var(--text-muted)}
			.ob-replay .banner,.ob-replay article,.ob-replay .overview {padding:10px 12px;border:1px solid var(--border-color);border-radius:var(--border-radius)}
			.ob-replay .overview {margin-bottom:8px;background:var(--subtle-bg)}
			.ob-replay .overview .top {display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px}
			.ob-replay .overview .facts {grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:6px}
			.ob-replay .overview .facts div {padding:6px 8px;border:1px solid var(--border-color);border-radius:8px;background:var(--card-bg)}
			.ob-replay .progress-track {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;margin:0 0 8px}
			.ob-replay .step {position:relative;text-align:center;padding:0 4px}
			.ob-replay .step:not(:last-child)::after {content:"";position:absolute;top:16px;left:50%;width:100%;height:3px;background:var(--gray-200);border-radius:3px;transition:background .25s ease,box-shadow .25s ease}
			.ob-replay .step.reached:not(:last-child)::after {background:var(--green-400);box-shadow:0 0 0 1px color-mix(in srgb,var(--green-400) 25%,transparent)}
			.ob-replay .step.current:not(:last-child)::after {background:linear-gradient(90deg,var(--blue-500),var(--gray-200))}
			.ob-replay .step .dot {position:relative;z-index:1;width:32px;height:32px;margin:0 auto 4px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid var(--border-color);background:var(--card-bg);color:var(--text-muted);transition:all .25s ease}
			.ob-replay .step.reached .dot {border-color:var(--green-400);color:var(--green-600);background:var(--subtle-bg)}
			.ob-replay .step.current .dot {border-color:var(--blue-500);color:var(--blue-600);background:var(--bg-blue);box-shadow:0 0 0 3px color-mix(in srgb,var(--blue-500) 15%,transparent);transform:scale(1.06)}
			.ob-replay .step small {font-size:.72rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
			.ob-replay .banner {background:var(--card-bg);border-inline-start:4px solid var(--accent);margin-bottom:8px}
			.ob-replay .event-card {display:flex;gap:10px;align-items:flex-start;padding:8px 10px;margin:8px 0;border:1px solid var(--border-color);border-radius:8px;background:var(--subtle-bg);transition:background .25s ease,border-color .25s ease}
			.ob-replay .event-icon {width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:var(--bg-blue);color:var(--blue-600);flex:none}
			.ob-replay .event-title {font-size:1.05rem;display:block}
			.ob-replay .transport {display:flex;align-items:center;flex-wrap:wrap;gap:6px}
			.ob-replay input[type=range] {flex:1;min-width:110px;accent-color:var(--accent)}
			.ob-replay .layout {display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:8px;margin-top:8px}
			@media(max-width:740px){.ob-replay .layout {grid-template-columns:minmax(0,1fr)}}
			.ob-replay .map {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
			.ob-replay .lane {padding:8px;border:1px solid var(--border-color);border-radius:8px;background:var(--card-bg);transition:border-color .25s ease,background .25s ease}
			.ob-replay .lane.active {border-color:var(--blue-400);background:color-mix(in srgb,var(--bg-blue) 35%,var(--card-bg))}
			.ob-replay .lane h5,.ob-replay .section-head {display:flex;align-items:center;gap:6px;flex-wrap:wrap}
			.ob-replay .section-head {justify-content:space-between;margin-bottom:8px}
			.ob-replay .lane h5 small {margin-inline-start:auto}
			.ob-replay .lane .indicator-pill {font-size:.72rem;margin-top:4px;display:inline-block}
			.ob-replay .lane-note {margin-top:4px;font-size:.72rem;line-height:1.3}
			.ob-replay .lane .track-node {display:block;margin-top:6px;width:100%}
			.ob-replay .empty {margin-top:8px;padding:8px;border:1px dashed var(--border-color);border-radius:8px;font-size:.75rem;color:var(--text-muted)}
			.ob-replay .dependencies {max-height:170px;overflow:auto}
			.ob-replay .history-list {max-height:130px;overflow:auto}
			.ob-replay .edge {display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:4px;border-bottom:1px solid var(--border-color)}
			.ob-replay .edge.reversed small {color:var(--red-600)}
			.ob-replay .history-list button {display:block;text-align:start;width:100%;white-space:normal;padding:4px 6px}
			.ob-replay .history-list [aria-current=step] {background:var(--bg-blue);color:var(--text-color);font-weight:600}
			.ob-replay .focused .expert,.ob-replay.focused .expert,.ob-replay [hidden] {display:none!important}
			.ob-replay.focused .journey {margin:0}
						.ob-replay .track-node {text-align:start;overflow-wrap:anywhere;max-width:100%;padding:6px 8px;border:1px dashed var(--border-color);border-radius:8px;background:var(--control-bg);color:var(--text-color);opacity:.78;transition:all .2s ease}
			.ob-replay .track-node.reached {border-style:solid;opacity:1;background:var(--card-bg)}
						.ob-replay .track-node.current {border:1px solid var(--blue-500);border-inline-start:4px solid var(--blue-500);background:var(--bg-blue);color:var(--text-color);opacity:1}
			.ob-replay .track-node.current .phase {color:var(--blue-600);font-weight:600}
			.ob-replay .track-node[aria-pressed=true] {outline:1px solid var(--accent);outline-offset:-1px}
			.ob-replay .track-node .chip-head {display:flex;gap:6px;justify-content:space-between;align-items:center}
			.ob-replay .kind {font-size:.68rem;font-weight:600;text-transform:uppercase;letter-spacing:.02em}
			.ob-replay .track-node.is-reversed {border-color:color-mix(in srgb,var(--red-500) 45%,var(--border-color))}
			.ob-replay .reversed {color:var(--red-600)}
			.ob-replay .facts {display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;overflow-wrap:anywhere}
			.ob-replay .facts b {font-size:.88rem;font-weight:550}
			.ob-replay .refs {margin:8px 0;display:grid;gap:3px}
			.ob-replay .refs button {text-align:start;white-space:normal;overflow-wrap:anywhere}
			@media(max-width:800px){.ob-replay .map {grid-template-columns:1fr}.ob-replay .progress-track {grid-template-columns:repeat(5,minmax(56px,1fr));overflow:auto}.ob-replay .lane .track-node {display:inline-block;width:auto;margin-inline-end:5px}}
			@media(prefers-reduced-motion:reduce){.ob-replay *{transition:none!important}}
			</style>
			<div class="overview"><div class="top"><small>BUSINESS OVERVIEW · CURRENT STATE</small>
				<b>${esc(name)}</b><span class="indicator-pill ${statusTone(status(order))}">${esc(status(order))}</span></div>
				<div class="facts">${facts([["Customer",order.facts.Customer],["Ordered",summary.Ordered],["Net delivered",summary.Delivered],
					["Pending delivery",pending],["Invoices / credits",summary["Submitted invoices / credits"]],["Linked payments",summary["Linked payment allocations"]]].filter(([,v]) => v && v !== "—"))}</div>
				${summary["Invoice balances (whole documents)"] !== "—" ? `<small class="mt-1">Invoice balances (whole documents): ${esc(summary["Invoice balances (whole documents)"])}</small>` : ""}
			</div>
			<article class="journey"><div class="section-head"><h4>Business journey</h4><div>
				<span class="expert"><button class="btn btn-default btn-xs" data-view="journey" aria-pressed="true">Journey View</button>
				<button class="btn btn-default btn-xs" data-view="dependencies" aria-pressed="false">Dependency View</button></span>
				<button class="btn btn-default btn-xs focus" aria-pressed="false">Focus mode</button></div></div>
				<div class="progress-track">${Object.keys(types).map(type => `<div class="step" data-step="${stages[type]}"><div class="dot">${frappe.utils.icon(types[type][0], "sm")}</div><small>${stages[type]}</small></div>`).join("")}</div>
				<div class="map">${Object.keys(types).map(stage).join("")}</div><div class="dependencies" hidden>
				<small class="mb-2">Actual parent → child links. Return and amendment relationships are labelled in red.</small>
				${edges.map(([a,b,r])=>`<div class="edge ${/Return|Amendment/.test(r) ? "reversed" : ""}">${reference(a)} <small>— ${esc(r)} →</small> ${reference(b)}</div>`).join("") || "No linked relationships visible."}</div></article>
			<div class="banner"><div class="section-head"><small class="progress-label"></small><small class="muted">Recorded events only</small></div>
				<div class="event-card"><div class="event-icon">${frappe.utils.icon("clock", "md")}</div><div>
					<small class="event-kind"></small><b class="event-title"></b><div class="explanation"></div><small class="stamp"></small></div></div>
				<div class="transport">
				${controls.map(([action, label]) => `<button class="btn btn-${action === "play" ? "primary" : "default"} btn-sm" data-action="${action}">${__(label)}</button>`).join("")}
				<input type="range" aria-label="Seek event" min="0" max="${events.length - 1}" value="0">
				<select aria-label="Playback speed" title="Playback speed">${[0.5,1,2].map(x=>`<option value="${x}" ${x===1?"selected":""}>${x}×</option>`).join("")}</select></div>
				<details class="expert mt-2"><summary>Event history · ${events.length} recorded events</summary><div class="history-list">
					${events.map((e,i)=>`<button class="btn btn-link btn-sm" data-event="${i}">${esc(formatTime(e[0]))} · ${esc(eventName(e))} · ${esc(nodes[e[1]].name)}</button>`).join("")}
				</div></details></div>
			<div class="layout expert"><article class="inspector"></article><article><h4>Business insights</h4>
				<ul>${insights.map(s=>`<li>${esc(s)}</li>`).join("")}</ul><small class="mt-2">Current business state, not a reconstructed historical balance.</small></article></div>
		</section>`);
		const action = key => panel.find(`[data-action="${key}"]`);
		function paint() {
			const [time, current, label] = events[cursor], n = nodes[selected];
			const reached = new Set(events.slice(0, cursor + 1).map(([, id]) => id));
			const reachedStages = new Set(events.slice(0, cursor + 1).map(([, id]) => stages[nodes[id].type]));
			const step = nodes[current], submitted = label === "Submission recorded", cancelled = label === "Cancellation recorded";
			panel.find(".event-kind").text(kind(step) || step.type);
			panel.find(".event-title").text(eventName(events[cursor]));
			let explanation = types[step.type][submitted ? 2 : 1];
			if (step.is_return) explanation = submitted ? "The return was confirmed on this document." : "A return record was opened.";
			if (cancelled) explanation = `Cancellation recorded for this ${title(step).toLowerCase()}.`;
			panel.find(".explanation").text(explanation);
			panel.find(".stamp").text(`${step.name} · Recorded ${formatTime(time)} · ${frappe.boot.time_zone.system}`);
			panel.find(".event-icon").html(frappe.utils.icon(types[step.type][0], "md"));
			panel.find("input").val(cursor);
			panel.find(".progress-label").text(`Event ${cursor + 1} of ${events.length}`);
			action("prev").prop("disabled", cursor === 0);
			action("next").prop("disabled", cursor === events.length - 1);
			action("play").text(timer ? "Pause" : "Play").prop("disabled", events.length === 1);
			panel.find("[data-event]").removeAttr("aria-current").filter(`[data-event="${cursor}"]`).attr("aria-current","step");
			panel.find(".step").each((_, el) => {
				const name = el.dataset.step, active = stages[step.type] === name;
				$(el).toggleClass("reached", reachedStages.has(name)).toggleClass("current", active).attr("aria-current", active ? "step" : null);
			});
			panel.find(".lane").each((_, el) => $(el).toggleClass("active", el.dataset.stage === stages[step.type]));
			panel.find(".track-node").each((_, el) => {
				const id = Number(el.dataset.node), card = $(el);
				card.toggleClass("reached", reached.has(id)).toggleClass("current", id === current).attr("aria-pressed", id === selected);
				if (id === current) card.attr("aria-current", "step"); else card.removeAttr("aria-current");
				card.find(".phase").text(id === current ? "Current event" : reached.has(id) ? "Reached earlier" : "Upcoming");
			});
			const refs = [];
			edges.forEach(([a, b, relation]) => {
				if (a !== selected && b !== selected) return;
				const id = a === selected ? b : a;
				refs.push(`<button class="btn btn-default btn-xs" data-node="${id}">${a === selected ? "Links to" : "Linked from"}
					${esc(nodes[id].name)} · ${esc(relation)}</button>`);
			});
			const url = frappe.utils.get_form_link(n.type, n.name);
			const labels = {"Warehouse": "Warehouse", "Document quantity": "Quantity", "Document total": n.type === "Sales Order" ? "Order total" : n.is_return ? "Return total" : "Document total",
				"Payment amount": "Payment amount", "Linked allocations": "Linked allocations", "Outstanding": "Outstanding"};
			const details = Object.entries(n.facts).filter(([key]) => labels[key]).map(([key, value]) => [labels[key], value]);
			panel.find(".inspector").html(`<small>SELECTED DOCUMENT · ${esc(n.type)}${n.is_return ? ` · ${esc(title(n))}` : ""}</small><h4>${esc(n.name)}</h4>
				<div class="facts">${facts([["Current status", status(n)], [current === selected ? label : "Creation recorded", formatTime(current === selected ? time : n.created)], ...details])}</div>
				<small class="mt-2">Related documents</small><div class="refs">${refs.join("") || "None visible"}</div>
				<a class="btn btn-default btn-sm" href="${esc(url)}">Open Document</a>`);
		}
		function stop() { clearInterval(timer); timer = null; }
		function play() {
			stop();
			timer = setInterval(() => seek(cursor + 1), 2000 / Number(panel.find("select").val()));
			paint();
		}
		function seek(position) {
			cursor = Math.max(0, Math.min(events.length - 1, position));
			selected = events[cursor][1];
			if (cursor === events.length - 1) stop();
			paint();
		}
		panel.on("click", "[data-action]", function () {
			const playing = !!timer;
			stop();
			switch (this.dataset.action) {
				case "play":
					if (playing) break;
					if (cursor === events.length - 1) seek(0);
					return play();
				case "prev": return seek(cursor - 1);
				case "next": return seek(cursor + 1);
				case "restart": return seek(0);
			}
			paint();
		}).on("input", "input", function () { stop(); seek(Number(this.value)); })
			.on("change", "select", () => { if (timer) play(); })
			.on("click", "[data-event]", function () { stop(); seek(Number(this.dataset.event)); })
			.on("click", "[data-view]", function () {
				const journey = this.dataset.view === "journey";
				panel.find(".map").prop("hidden", !journey);
				panel.find(".dependencies").prop("hidden", journey);
				panel.find("[data-view]").attr("aria-pressed", false);
				$(this).attr("aria-pressed", true);
			}).on("click", ".focus", function () {
				const focused = panel.find(".ob-replay").toggleClass("focused").hasClass("focused");
				if (focused) panel.find('[data-view="journey"]').trigger("click");
				$(this).attr("aria-pressed", focused).text(focused ? "Exit focus" : "Focus mode");
			}).on("click", "[data-node]", function () {
				stop(); selected = Number(this.dataset.node);
				if (panel.find(".ob-replay").hasClass("focused")) return seek(events.findIndex(([,id]) => id === selected));
				paint();
			})
			.on("click", ".inspector a", () => dialog.hide());
		paint();
	}
}
