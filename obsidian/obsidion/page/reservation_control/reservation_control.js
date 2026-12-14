frappe.pages["reservation-control"].on_page_load = function (wrapper) {
	const page = frappe.ui.make_app_page({
		parent: wrapper, title: __("Stock Reservation Intelligence Center"), single_column: true,
	});
	const entry = "Stock Reservation Entry";
	const event = "obsidian_reservations_changed";
	const soon = "Expiring Soon", expired = "Expired — Awaiting Release";
	const allActive = "Active (including expiring)", held = "With remaining quantity";
	const statuses = ["Active", soon, expired, "Cancelled", "Closed", "Delivered", allActive, held];
	const labels = [
		["Total Reservations", "blue", "list", ""], ["Active Reservations", "green", "check", allActive],
		["Remaining Reserved Quantity", "blue", "package", held], [soon, "orange", "clock", soon],
		[expired, "red", "bell", expired], ["Cancelled Reservations", "gray", "x", "Cancelled"],
	];
	const tabs = ["", "Active", soon, expired, "Cancelled"];
	const headers = [entry, "Sales Order", "Customer", "Item", "Warehouse", "Reserved Quantity",
		"Expiry Time", "Remaining Time", "Status", "Details"];
	const root = $(`<section class="reservation-control">
		<style>
		.reservation-control { padding: 16px; }
		.reservation-control .cards { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); grid-auto-rows:1fr; gap:12px; margin-bottom:18px; }
		@media (max-width:767px) { .reservation-control .cards { grid-template-columns:repeat(2,minmax(0,1fr)); } }
		@media (max-width:420px) { .reservation-control .cards { grid-template-columns:1fr; } }
		.reservation-control .cards button, .reservation-control article { padding:16px; border:1px solid var(--border-color); border-radius:var(--border-radius); background:var(--card-bg); }
		.reservation-control .cards button { text-align:start; display:grid; gap:8px; }
		.reservation-control .cards button:hover, .reservation-control button[aria-pressed=true] { border-color:var(--text-muted); background:var(--subtle-bg); }
		.reservation-control .cards svg { float:right; }
		.reservation-control strong { color:var(--text-color); font-size:1.5rem; font-variant-numeric:tabular-nums; }
		.reservation-control .panels { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr)); gap:12px; margin-bottom:16px; }
		.reservation-control article { min-width:0; }
		.reservation-control h4 { font-size:var(--text-base); margin:0 0 12px; }
		.reservation-control .toolbar { display:flex; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:12px; }
		.reservation-control .toolbar input { width:min(100%,24rem); margin-inline-end:auto; }
		.reservation-control .bars progress { display:block; width:100%; height:8px; accent-color:var(--blue-500); margin:4px 0 10px; }
		.reservation-control .attention, .reservation-control .feed, .reservation-control .bars { max-height:230px; overflow:auto; overflow-wrap:anywhere; }
		#page-reservation-control .page-form input::placeholder,
		#page-reservation-control .page-form .placeholder span { color:var(--text-color); opacity:1; }
		.reservation-control td { white-space:nowrap; }
		</style>
		<div class="cards">${labels.map(([label, color, icon, filter]) => `<button type="button" data-status="${filter}">
			<span><span class="indicator ${color}">${__(label)}</span>${frappe.utils.icon(icon, "sm")}</span><strong>—</strong></button>`).join("")}</div>
		<div class="panels">
			<article><h4>${__("Reservation Status Distribution")}</h4><div class="donut"></div></article>
			<article><h4>${__("Top Products by Remaining Quantity")}</h4><div class="bars"></div></article>
		</div><div class="panels">
			<article><h4>${__("Requires Immediate Attention")}</h4><div class="attention"></div></article>
			<article><h4>${__("Live Activity · This Session")}</h4><div class="feed"></div></article>
		</div>
		<h4>${__("Reservation Register")}</h4><div class="toolbar">
			<input type="search" class="form-control" aria-label="${__("Search reservations")}" placeholder="${__("Search ID, Sales Order, customer or item")}">
			${tabs.map(status => `<button class="btn btn-default btn-sm" data-status="${status}">${__(status === expired ? "Awaiting Release" : status || "All")}</button>`).join("")}
		</div>
		<div class="table-responsive"><table class="table"><thead><tr>
		${headers.map(label => `<th>${__(label)}</th>`).join("")}
		</tr></thead><tbody></tbody></table></div><p class="text-muted"></p>
	</section>`).appendTo(page.main);
	const body = root.find("tbody"), cards = root.find("strong"), note = root.find("p");
	const search = root.find("input[type=search]"), escape = frappe.utils.escape_html;
	const sync = $('<small class="text-muted ml-2"></small>').insertAfter(page.indicator);
	const filters = {};
	for (const label of ["Customer", "Warehouse", "Status"]) {
		filters[label] = page.add_field({
			label: __(label), fieldname: label.toLowerCase(), fieldtype: label === "Status" ? "Select" : "Link",
			options: label === "Status" ? ["", ...statuses] : label, change: tick,
		});
	}
	page.set_primary_action(__("Refresh"), refresh, "refresh");
	page.add_inner_button(__("Export CSV"), exportCSV);
	root.on("click", "[data-status]", function () { filters.Status.set_value(this.dataset.status); });
	root.on("click", "[data-details]", function () { details(this.dataset.details); });
	search.on("input", tick);
	let rows = [], clock = 0, timer, fallback, request = 0, ready = false;
	let donut, donutKey, barsKey, dialog, previous, activity = [];

	function tick() {
		if (!ready) return;
		const now = performance.now() + clock;
		const totals = new Map();
		const term = search.val().trim().toLowerCase(), selected = filters.Status.get_value();
		let changed = false;
		let active = 0, expiring = 0, overdue = 0, visible = 0, cancelled = 0;
		for (const row of rows) {
			const seconds = row.expiry == null ? null : Math.ceil((row.expiry - now) / 1000);
			let status = row.docstatus === 2 ? "Cancelled" : row.status;
			let color = "gray", countdown = "—";
			if (row.remaining > 0) {
				status = "Active";
				color = "green";
				if (seconds !== null) {
					const s = Math.max(0, seconds);
					countdown = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
						.map(n => String(n).padStart(2, "0")).join(":");
					if (seconds <= 300) {
						status = seconds <= 0 ? expired : soon;
						color = seconds <= 0 ? "red" : "orange";
					}
				}
			}
			const matchesStatus = !selected || selected === status ||
				(selected === allActive && (status === "Active" || status === soon)) || (selected === held && row.remaining > 0);
			const show = matchesStatus && (!term || row.searchText.includes(term)) &&
				Object.entries({Customer: row.customer, Warehouse: row.warehouse})
					.every(([key, value]) => !filters[key].get_value() || filters[key].get_value() === value);
			changed ||= row.viewStatus !== status || row.tr.hidden === show;
			row.viewStatus = status;
			row.tr.hidden = !show;
			if (!show) continue;
			visible++;
			if (status === "Cancelled") cancelled++;
			if (row.remaining > 0) totals.set(row.stock_uom, (totals.get(row.stock_uom) || 0) + row.remaining);
			if (status === "Active" || status === soon) active++;
			if (status === soon) expiring++;
			if (status === expired) overdue++;
			row.tr.cells[7].textContent = countdown;
			const badge = row.tr.cells[8].firstChild;
			badge.className = `indicator-pill ${color}`;
			badge.textContent = __(status);
		}
		const quantity = [...totals].map(([unit, qty]) => `${flt(qty, 9)} ${unit}`).join(" · ");
		[visible, active, quantity || "0", expiring, overdue, cancelled].forEach((value, i) => cards.eq(i).text(value));
		note.text(visible ? "" : __("No matching reservations."));
		if (changed) analytics(rows.filter(row => !row.tr.hidden));
		root.find("[data-status]").each((_, button) => button.setAttribute("aria-pressed", button.dataset.status === (selected || "")));
	}

	function analytics(visible) {
		const counts = new Map(), products = new Map(), attention = [];
		for (const row of visible) {
			counts.set(row.viewStatus, (counts.get(row.viewStatus) || 0) + 1);
			if ([soon, expired].includes(row.viewStatus)) attention.push(row);
			if (row.remaining <= 0) continue;
			if (!products.has(row.stock_uom)) products.set(row.stock_uom, new Map());
			const items = products.get(row.stock_uom);
			items.set(row.item_code, (items.get(row.item_code) || 0) + row.remaining);
		}
		const distribution = [...counts].sort(([a], [b]) => a.localeCompare(b));
		const key = JSON.stringify(distribution);
		if (key !== donutKey) {
			donut?.destroy();
			donut = null;
			const target = root.find(".donut").empty();
			if (distribution.length) {
				const colors = {Active:"green", [soon]:"orange", [expired]:"red", Cancelled:"grey"};
				donut = new frappe.Chart(target[0], {type: "donut", height: 210, animate: false,
					colors: distribution.map(([status]) => colors[status] || "blue"),
					data: {labels: distribution.map(([status]) => __(status)), datasets: [{values: distribution.map(([, n]) => n)}]}});
			} else target.text(__("No matching reservations."));
			donutKey = key;
		}
		const ranked = [...products].map(([unit, items]) => [unit, [...items]
			.sort(([a, x], [b, y]) => y - x || a.localeCompare(b)).slice(0, 5)]);
		const rankingKey = JSON.stringify(ranked);
		if (rankingKey !== barsKey) {
			const bars = root.find(".bars").empty();
			for (const [unit, items] of ranked) {
				$("<h5>").text(unit).appendTo(bars);
				for (const [item, qty] of items) {
					$("<div>").text(`${item} · ${flt(qty, 9)} ${unit}`).appendTo(bars);
					$("<progress>").attr({"aria-label": item, max: items[0][1], value: qty}).appendTo(bars);
				}
			}
			if (!ranked.length) bars.text(__("No remaining reserved stock."));
			barsKey = rankingKey;
		}
		const panel = root.find(".attention").empty();
		for (const row of attention.sort((a, b) => a.expiry - b.expiry)) {
			$('<button class="btn btn-link btn-sm">').attr("data-details", row.name)
				.text(`${row.name} · ${__(row.viewStatus)}`).appendTo($("<div>").appendTo(panel));
		}
		if (!attention.length) panel.text(__("No matching reservations need attention."));
	}

	function details(name) {
		const row = rows.find(r => r.name === name);
		if (!row || !ready) return;
		dialog ??= new frappe.ui.Dialog({title: __("Reservation Details"), fields: [{fieldtype: "HTML", fieldname: "summary"}]});
		const values = [...row.tr.cells].slice(0, -1).map(cell => cell.textContent);
		const fields = [...headers.slice(0, -1), "Remaining Reserved Quantity", "Entry Status"];
		values.push(`${row.remaining} ${row.stock_uom}`, row.status);
		dialog.fields_dict.summary.$wrapper.html(fields.map((label, i) =>
			`<div class="mb-2"><small class="text-muted">${__(label)}</small><div>${escape(values[i])}</div></div>`).join(""));
		dialog.show();
	}

	function exportCSV() {
		if (!ready) return;
		const lines = [headers.slice(0, -1).map(label => __(label))];
		for (const row of rows) {
			if (!row.tr.hidden) lines.push([...row.tr.cells].slice(0, -1).map(cell => cell.textContent));
		}
		const csv = lines.map(line => line.map(cell => {
			const safe = /^[\s\uFEFF]*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(cell) ? "'" + cell : cell;
			return `"${safe.replaceAll('"', '""')}"`;
		}).join(",")).join("\r\n");
		const url = URL.createObjectURL(new Blob(["\uFEFF", csv], {type:"text/csv;charset=utf-8"}));
		const link = Object.assign(document.createElement("a"), {href:url, download:"stock-reservations.csv"});
		link.click();
		setTimeout(() => URL.revokeObjectURL(url), 0);
	}

	function observe(records, time) {
		const snapshot = new Map(records.map(row => [row.name, {...row}]));
		activity = activity.filter(change => snapshot.has(change.name));
		if (previous) {
			for (const [name, row] of snapshot) {
				const old = previous.get(name);
				if (old && Object.keys(row).every(field => old[field] === row[field])) continue;
				let message = old ? __("Record changed") : __("First observed");
				if (old && row.status !== old.status) message = `${old.status} → ${row.status}`;
				else if (old && row.remaining !== old.remaining) message = __("Remaining: {0} {1}", [row.remaining, row.stock_uom]);
				else if (old && row.expiry !== old.expiry) message = __("Expiry changed");
				activity.unshift({name, text: `${time} · ${name} · ${message}`});
			}
		}
		previous = snapshot;
		activity = activity.slice(0, 12);
		const feed = root.find(".feed").empty();
		for (const change of activity) $("<div>").text(change.text).appendTo(feed);
		if (!activity.length) feed.text(__("No changes observed this session."));
	}

	async function refresh() {
		const id = ++request;
		try {
			const data = await frappe.xcall("obsidian.obsidion.page.reservation_control.reservation_control.get_reservations");
			if (id !== request) return;
			clock = data.server_time - performance.now();
			const time = new Date(data.server_time).toLocaleTimeString();
			sync.text(__("Last sync: {0}", [time]));
			observe(data.rows, time);
			dialog?.hide();
			body.empty();
			rows = data.rows;
			for (const row of rows) {
				row.searchText = [row.name, row.voucher_no, row.customer, row.item_code].join("\n").toLowerCase();
				row.tr = body[0].insertRow();
				for (const [doctype, name] of [[entry, row.name], ["Sales Order", row.voucher_no]]) {
					$("<a>").attr("href", frappe.utils.get_form_link(doctype, name)).text(name).appendTo(row.tr.insertCell());
				}
				const expiry = row.expiry == null ? __("No expiry") : new Date(row.expiry).toLocaleString();
				for (const text of [row.customer, row.item_code, row.warehouse, `${row.reserved_qty} ${row.stock_uom}`, expiry, ""]) {
					row.tr.insertCell().textContent = text;
				}
				$("<span>").attr("title", __(row.status)).appendTo(row.tr.insertCell());
				$('<button class="btn btn-default btn-xs">').attr("data-details", row.name).text(__("Details")).appendTo(row.tr.insertCell());
			}
			ready = true;
			tick();
			if (!rows.length) analytics([]);
		} catch {
			if (id !== request) return;
			ready = false;
			rows = [];
			dialog?.hide();
			previous = null;
			activity = [];
			root.find(".feed").empty();
			analytics([]);
			body.empty();
			cards.text("—");
			note.text(__("Could not load reservations."));
		}
	}

	function connection() {
		const live = frappe.realtime.socket?.connected;
		page.set_indicator(live ? __("Live") : __("Polling"), live ? "green" : "orange");
		if (live) frappe.realtime.doctype_subscribe(entry);
		refresh();
	}

	$(wrapper).on("show", () => {
		if (timer) return;
		page.set_title(__("Stock Reservation Intelligence Center"));
		frappe.realtime.on(event, refresh);
		frappe.realtime.on("connect", connection);
		frappe.realtime.on("disconnect", connection);
		timer = setInterval(tick, 1000);
		fallback = setInterval(refresh, 60000);
		connection();
	}).on("hide", () => {
		clearInterval(timer);
		clearInterval(fallback);
		timer = null;
		donut?.destroy();
		donut = null;
		donutKey = null;
		request++;
		frappe.realtime.off(event, refresh);
		frappe.realtime.off("connect", connection);
		frappe.realtime.off("disconnect", connection);
		if (frappe.realtime.socket?.connected) frappe.realtime.doctype_unsubscribe(entry);
	});
};
