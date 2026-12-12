import frappe
from frappe.utils import now_datetime, get_datetime


def expire_reservations():
    now = now_datetime()
    
    ord = frappe.get_all("Sales Order", filters={
        "docstatus":1,
        "reserve_stock":1,
        "custom_reservation_expiry":["<=",now]
    },pluck="name")
    
    for n in ord:
        so =frappe.get_doc("Sales Order",n,for_update=True)
        if so.docstatus != 1 or not so.reserve_stock:
            continue
        
        if not so.custom_reservation_expiry:
            continue
        
        if get_datetime(so.custom_reservation_expiry) > now:
            continue
        
        ent =frappe.get_all("Stock Reservation Entry",filters={
            "voucher_type":"Sales Order",
            "voucher_no":n,
            "docstatus":1
        }, pluck="name")
        
        for e in ent:
            sre =frappe.get_doc("Stock Reservation Entry",e,for_update=True)
            if sre.docstatus != 1 or sre.status not in ["Reserved","Partially Reserved"]:
                continue
            if sre.from_voucher_type or sre.delivered_qty or sre.transferred_qty or sre.consumed_qty:
                continue
            if frappe.db.get_value("Sales Order Item",sre.voucher_detail_no,"picked_qty"):
                continue
            
            sre.cancel()