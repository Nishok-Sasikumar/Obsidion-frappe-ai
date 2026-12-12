import frappe
from frappe.utils import flt
from erpnext.manufacturing.doctype.bom.bom import make_variant_bom

@frappe.whitelist()
def scaled_variant_bom(source_name,bom_no,item,variant_items,target_doc=None):
    b =frappe.get_doc("BOM",source_name)
    b.check_permission("read")
    bom =make_variant_bom(source_name,bom_no,item,variant_items,target_doc)
    
    if not b.custom_size_rule:
        return bom
    if b.quantity != 1 or target_doc:
        frappe.throw("Use a template that have 1 as quantity")
    used =[]
    
    for r in b.custom_size_rule:
        if r.production_item != item:
            continue
        
        if r.size_factor <= 0 or r.base_material in used:
            frappe.throw("Worng size rule")
        used.append(r.base_material)
        count =0
        
        for i in bom.items:
            if i.item_code == r.base_material:
                i.qty =flt(i.qty * r.size_factor,i.precision("qty"))
                i.stock_qty =flt(i.qty * i.conversion_factor,i.precision("stock_qty"))
                count +=1
                
        if count != 1:
            frappe.throw("Select correct material")
            
    bom.custom_source_base_bom =b.name
    bom.set("custom_size_rule",[])
    return bom