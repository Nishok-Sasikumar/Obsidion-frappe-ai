from collections import defaultdict, deque

import frappe
from frappe.utils import flt

SO, SRE, DN, SI, PE = "Sales Order", "Stock Reservation Entry", "Delivery Note", "Sales Invoice", "Payment Entry"


def readable(doctype, filters, alternatives=None):
	"""Permission-filter candidate names, then check the actual document and its fields."""
	if not frappe.has_permission(doctype):
		return
	names = frappe.get_list(doctype, filters=filters, or_filters=alternatives, pluck="name", limit_page_length=0)
	for name in dict.fromkeys(names):
		doc = frappe.get_doc(doctype, name)
		if frappe.has_permission(doctype, doc=doc):
			doc.apply_fieldlevel_read_permissions()
			yield doc


def amounts(groups):
	return " · ".join(f"{value:,.9f}".rstrip("0").rstrip(".") + f" {unit}" for unit, value in sorted(groups.items()))


@frappe.whitelist()
def get_replay(sales_order: str):
	order = next(readable(SO, {"name": sales_order}), None)
	if not order:
		frappe.throw(frappe._("Sales Order not available."), frappe.PermissionError)
	company = {"company": order.company}
	root = (SO, order.name)
	docs, edges = {root: order}, set()
	lines = {root: {row.name for row in order.get("items") or []}}
	queue = deque([root])

	def connect(source, doc, relation, matched=()):
		"""Queue a document only when first seen or when new order-linked item rows are found."""
		key = (doc.doctype, doc.name)
		edges.add((source, key, relation))
		new_lines = set(matched) - lines.get(key, set())
		if key not in docs or new_lines:
			docs[key] = doc
			lines.setdefault(key, set()).update(new_lines)
			queue.append(key)

	# Parent and row links are both used by ERPNext's document mappers.
	item_links = {
		SO: [(DN, "against_sales_order", "so_detail"), (SI, "sales_order", "so_detail")],
		DN: [(SI, "delivery_note", "dn_detail")],
		SI: [(DN, "against_sales_invoice", "si_detail")],
	}
	while queue:
		source = queue.popleft()
		dt, name = source
		if dt == SO:
			for reservation in readable(SRE, {**company, "voucher_type": SO, "voucher_no": name}):
				if reservation.get("voucher_no") == name:
					connect(source, reservation, "Reservation")
		for target, parent_field, row_field in item_links.get(dt, []):
			child = target + " Item"
			query = [[child, parent_field, "=", name]]
			if lines[source]:
				query.append([child, row_field, "in", list(lines[source])])
			for linked in readable(target, company, query):
				matched = [r.name for r in linked.get("items") or [] if r.get(row_field) in lines[source]
					or (r.get(parent_field) == name and not r.get(row_field))]
				if matched:
					connect(source, linked, "Item reference", matched)
		if dt in (DN, SI):
			for linked in readable(dt, company, [[dt, "return_against", "=", name], [dt, "amended_from", "=", name]]):
				for field, label in (("return_against", "Return"), ("amended_from", "Amendment")):
					if linked.get(field) == name:
						# A document-level return is not proof all its items belong to this order.
						connect(source, linked, label)
		if dt in (SO, SI):
			for payment in readable(PE, {**company, "references.reference_name": name}):
				if any((r.get("reference_doctype"), r.get("reference_name")) == source for r in payment.get("references") or []):
					connect(source, payment, "Payment reference")

	index = {key: i for i, key in enumerate(docs)}
	nodes, events, balances = [], [], []
	allocations = defaultdict(float)
	for key, doc in docs.items():
		dt, name = key
		i = index[key]
		items = doc.get("items") or []
		qty = defaultdict(float)
		for row in items:
			if row.get("uom") and row.get("qty") is not None:
				qty[row.uom] += row.qty
		if dt == SRE and doc.get("stock_uom") and doc.get("reserved_qty") is not None:
			qty[doc.stock_uom] = doc.reserved_qty
		facts = {"Customer": doc.get("customer"), "Document quantity": amounts(qty),
			"Warehouse": ", ".join(sorted({r.warehouse for r in items if r.get("warehouse")})) or doc.get("warehouse")}
		if doc.get("currency") and doc.get("grand_total") is not None:
			facts["Document total"] = amounts({doc.currency: doc.grand_total})
		if dt == SI and doc.docstatus == 1 and doc.get("party_account_currency") and doc.get("outstanding_amount") is not None:
			facts["Outstanding"] = amounts({doc.party_account_currency: doc.outstanding_amount})
			balances.append(f"{name}: {facts['Outstanding']}")
		if dt == PE:
			facts["Customer"] = doc.party if doc.party_type == "Customer" else None
			if doc.get("paid_amount") is not None and doc.get("paid_from_account_currency"):
				facts["Payment amount"] = amounts({doc.paid_from_account_currency: doc.paid_amount})
			unit = doc.get("paid_from_account_currency" if doc.payment_type == "Receive" else "paid_to_account_currency")
			linked = [r for r in doc.get("references") or []
				if ((r.get("reference_doctype"), r.get("reference_name")), key, "Payment reference") in edges]
			if unit and linked and all(r.get("allocated_amount") is not None for r in linked):
				value = sum(r.allocated_amount for r in linked)
				facts["Linked allocations"] = f"{doc.payment_type}: {amounts({unit: value})}"
				if doc.docstatus == 1:
					allocations[f"{unit} ({doc.payment_type})"] += value
		nodes.append(dict(type=dt, name=name, created=doc.creation, status=doc.get("status"),
			docstatus=doc.docstatus, is_return=doc.get("is_return"), facts={k: v for k, v in facts.items() if v}))
		events.append((doc.creation, i, "Document created"))
		for version in readable("Version", {"ref_doctype": dt, "docname": name}):
			for field, old, new in (frappe.parse_json(version.get("data") or "{}").get("changed") or []):
				label = {("0", "1"): "Submission recorded", ("1", "2"): "Cancellation recorded"}.get((str(old), str(new)))
				if field == "docstatus" and label:
					events.append((version.creation, i, label))

	summary = {}
	for label, field in (("Ordered", "qty"), ("Delivered", "delivered_qty"), ("Pending delivery", None)):
		group = defaultdict(float)
		for row in order.get("items") or []:
			if row.get("uom") and row.get("qty") is not None and row.get("delivered_qty") is not None:
				value = row.get(field) if field else max(0, row.qty - row.delivered_qty)
				if field or order.docstatus == 1 and order.status != "Closed":
					group[row.uom] += flt(value)
		summary[label] = amounts(group) or "—"
	summary["Submitted invoices / credits"] = str(sum(n["type"] == SI and n["docstatus"] == 1 for n in nodes))
	summary["Linked payment allocations"] = amounts(allocations) or "—"
	summary["Invoice balances (whole documents)"] = " · ".join(balances) or "—"
	return dict(nodes=nodes, edges=sorted((index[a], index[b], label) for a, b, label in edges),
		events=sorted(events), summary=summary)
