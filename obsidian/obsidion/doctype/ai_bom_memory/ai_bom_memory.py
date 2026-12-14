# Copyright (c) 2026, Nishok and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.utils import now_datetime


class AIBOMMemory(Document):
    def validate(self):
        if self.memory_type == "Approved Preference" and self.is_active and not self.approved_by:
            frappe.throw("Approved Preference requires approval before activation")

        # Validate JSON value
        try:
            frappe.parse_json(self.value)
        except Exception:
            frappe.throw("Value must be valid JSON")

    def before_insert(self):
        if self.memory_type == "Approved Preference" and self.requires_approval:
            self.status = "Pending Approval"
            self.is_active = 0

    def on_submit(self):
        if self.status == "Pending Approval":
            frappe.throw("Cannot submit pending approval memory. Use Approve action.")

    def approve(self):
        """Approve this memory entry."""
        if self.status != "Pending Approval":
            frappe.throw("Only pending approval entries can be approved")

        self.status = "Active"
        self.is_active = 1
        self.approved_by = frappe.session.user
        self.approved_on = now_datetime()
        self.save()
        frappe.msgprint("Memory entry approved and activated")

    def reject(self):
        """Reject this memory entry."""
        if self.status != "Pending Approval":
            frappe.throw("Only pending approval entries can be rejected")

        self.status = "Rejected"
        self.is_active = 0
        self.save()
        frappe.msgprint("Memory entry rejected")

    def archive(self):
        """Archive this memory entry."""
        self.status = "Archived"
        self.is_active = 0
        self.save()
        frappe.msgprint("Memory entry archived")


@frappe.whitelist()
def get_active_memories(company=None, product_family=None, material_category=None):
    """Get active memory entries for use in AI context."""
    filters = {"is_active": 1, "status": "Active"}
    if company:
        filters["company"] = company
    if product_family:
        filters["product_family"] = product_family
    if material_category:
        filters["material_category"] = material_category

    memories = frappe.get_all("AI BOM Memory", filters=filters,
                              fields=["memory_type", "key", "value", "description",
                                      "product_family", "material_category"],
                              order_by="modified desc")
    return memories