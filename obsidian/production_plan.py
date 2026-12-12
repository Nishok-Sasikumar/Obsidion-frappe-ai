import frappe
from frappe.utils import flt

@frappe.whitelist()
def calculate_qty(total,percentages):
    total =flt(total)
    percentages =frappe.parse_json(percentages)
    qty =[]
    rem =[]
    if total <=0 or total !=int(total):
        frappe.throw("Enter valid total pairs")
    if not percentages or round(sum(percentages),2) !=100:
        frappe.throw("Percentage must be 100")
    for p in percentages:
        if p <=0:
            frappe.throw("Enter positive percentage")
        n =int(total) *round(p *100)
        qty.append(n //10000)
        rem.append(n %10000)
    while sum(qty) < total:
        i =rem.index(max(rem))
        qty[i] +=1
        rem[i] =-1
    if min(qty) <=0:
        frappe.throw("Increase total pairs")
    return qty
def validate_size_bom(doc,method=None):
    if doc.get_items_from or not doc.custom_total_pairs:
        return
    for i in doc.po_items:
        bom =frappe.get_doc("BOM", i.bom_no)
        if bom.item != i.item_code or bom.docstatus != 1 or not bom.is_active:
            frappe.throw("Select correct BOM")