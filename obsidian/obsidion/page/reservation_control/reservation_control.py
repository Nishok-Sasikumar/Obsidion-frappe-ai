from time import time
from zoneinfo import ZoneInfo

import frappe
from frappe.realtime import get_doctype_room
from frappe.utils import flt, get_system_timezone

ENTRY = "Stock Reservation Entry"


@frappe.whitelist()
def get_reservations():
	for doctype in (ENTRY, "Sales Order"):
		frappe.has_permission(doctype, "read", throw=True)

	entries = frappe.get_list(
		ENTRY,
		filters={"voucher_type": "Sales Order", "docstatus": ["in", [1, 2]]},
		fields=["name", "voucher_no", "item_code", "warehouse", "stock_uom", "reserved_qty",
			"delivered_qty", "transferred_qty", "consumed_qty", "status", "docstatus"],
		order_by="modified desc", limit_page_length=0,
	)
	orders = frappe.get_list(
		"Sales Order", filters={"name": ["in", {e.voucher_no for e in entries}]},
		fields=["name", "customer", "custom_reservation_expiry"], limit_page_length=0,
	) if entries else []
	visible = {o.name: o for o in orders if frappe.has_permission("Sales Order", doc=o.name)}
	zone = ZoneInfo(get_system_timezone())
	precision = frappe.get_precision(ENTRY, "reserved_qty")
	rows = []
	for entry in entries:
		order = visible.get(entry.voucher_no)
		if not order or not frappe.has_permission(ENTRY, doc=entry.name):
			continue
		entry.customer = order.customer
		expiry = order.custom_reservation_expiry
		entry.expiry = expiry.replace(tzinfo=zone).timestamp() * 1000 if expiry else None
		used = sum(flt(entry.pop(field)) for field in ("delivered_qty", "transferred_qty", "consumed_qty"))
		entry.remaining = max(0, flt(entry.reserved_qty - used, precision))
		if entry.docstatus == 2 or entry.status in ("Closed", "Delivered", "Cancelled"):
			entry.remaining = 0
		rows.append(entry)
	return {"rows": rows, "server_time": time() * 1000}


def notify_dashboard(doc, method=None):
	if doc.doctype == "Sales Order" and not doc.has_value_changed("custom_reservation_expiry"):
		return
	if doc.doctype == ENTRY and doc.voucher_type != "Sales Order":
		return
	frappe.publish_realtime("obsidian_reservations_changed", room=get_doctype_room(ENTRY), after_commit=True)
