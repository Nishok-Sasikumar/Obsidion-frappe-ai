import frappe
from frappe.utils import date_diff, today

def validate_return(doc,method=None):
    if not doc.is_return or doc.company !="Obsidian":
        return
    if doc.doctype =="Sales Invoice" and not doc.update_stock:
        return
    
    
    if not doc.return_against:
        frappe.throw("Select original document")
        
    date = frappe.db.get_value(doc.doctype,doc.return_against,"posting_date")
    if not date or date_diff(today(),date) not in range(8):
        frappe.throw("Return allowed only within 7 days")
        
    conditions =["Damaged","Used","Unused"]
    warehouses =["Return Damaged - OB","Return Used - OB","Return Unused - OB"]
    
    for i in doc.items:
        if not frappe.db.get_value("Item",i.item_code,"is_stock_item"):
            continue
        if doc.doctype =="Delivery Note":
            if i.custom_return_condition not in conditions:
                frappe.throw("Select Return Condition")
            i.warehouse = "Return " +i.custom_return_condition +" - OB"
            
        if i.warehouse not in warehouses:
            frappe.throw("Select a return warehouse")