# Copyright (c) 2026, Nishok and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from obsidian.ai_bom import _saved_bom


class AIBOMSnapshot(Document):
    def validate(self):
        # Ensure BOM is in draft state for snapshots
        bom = _saved_bom(self.bom)
        if bom.docstatus != 0:
            frappe.throw("Snapshots can only be created for draft BOMs")


@frappe.whitelist()
def create_snapshot(bom_name, user_instruction, proposed_changes=None):
    """Create a snapshot of the current BOM state."""
    bom = _saved_bom(bom_name)

    if bom.docstatus != 0:
        frappe.throw("Can only snapshot draft BOMs")

    snapshot = frappe.new_doc("AI BOM Snapshot")
    snapshot.bom = bom_name
    snapshot.bom_data = frappe.as_json(bom.as_dict())
    snapshot.user_instruction = user_instruction
    snapshot.proposed_changes = frappe.as_json(proposed_changes) if proposed_changes else "[]"
    snapshot.insert()
    return snapshot.name


@frappe.whitelist()
def restore_snapshot(snapshot_name):
    """Restore BOM from snapshot."""
    snapshot = frappe.get_doc("AI BOM Snapshot", snapshot_name)
    snapshot.check_permission("read")
    bom = _saved_bom(snapshot.bom)

    if bom.docstatus != 0:
        frappe.throw("Can only restore draft BOMs")

    bom.check_permission("write")

    # Restore from snapshot data
    bom_data = frappe.parse_json(snapshot.bom_data)

    # Clear and restore items
    bom.set("items", [])
    for item in bom_data.get("items", []):
        bom.append("items", item)

    # Clear and restore operations
    bom.set("operations", [])
    for op in bom_data.get("operations", []):
        bom.append("operations", op)

    # Restore other fields
    for field in ["quantity", "uom", "company", "is_active", "is_default"]:
        if field in bom_data:
            bom.set(field, bom_data[field])

    bom.save()
    snapshot.restored = 1
    snapshot.save()

    return bom.name
