app_name = "obsidian"
app_title = "Obsidion"
app_publisher = "Nishok"
app_description = "A retail and manufacturing company"
app_email = "nishok2005kuro@gmail.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "obsidian",
# 		"logo": "/assets/obsidian/logo.png",
# 		"title": "Obsidion",
# 		"route": "/obsidian",
# 		"has_permission": "obsidian.api.permission.has_app_permission",
# 	}
# ]


fixtures = [
    {
        "dt":"Client Script",
        "filters":[ ["name", "in", ["Production Plan","Return Warehouse"]]
        ]
    }
]
scheduler_events = {
    "cron": {
        "* * * * *": [
            "obsidian.reservation_scheduler.expire_reservations"
        ]
    }
}

doc_events = {
      "Production Plan": {
        "validate": "obsidian.production_plan.validate_size_bom"
    },
    "Sales Invoice": {
        "validate": "obsidian.sales_return.validate_return"
    },
    "Delivery Note": {
        "validate": "obsidian.sales_return.validate_return"
    }
}


override_whitelisted_methods = {
    "erpnext.manufacturing.doctype.bom.bom.make_variant_bom":"obsidian.bom_scaling.scaled_variant_bom"
}


# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/obsidian/css/obsidian.css"
# app_include_js = "/assets/obsidian/js/obsidian.js"

# include js, css files in header of web template
# web_include_css = "/assets/obsidian/css/obsidian.css"
# web_include_js = "/assets/obsidian/js/obsidian.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "obsidian/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_kanban_js = {"doctype" : "public/js/doctype_kanban.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "obsidian/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# automatically load and sync documents of this doctype from downstream apps
# importable_doctypes = [doctype_1]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "obsidian.utils.jinja_methods",
# 	"filters": "obsidian.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "obsidian.install.before_install"
# after_install = "obsidian.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "obsidian.uninstall.before_uninstall"
# after_uninstall = "obsidian.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "obsidian.utils.before_app_install"
# after_app_install = "obsidian.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "obsidian.utils.before_app_uninstall"
# after_app_uninstall = "obsidian.utils.after_app_uninstall"

# Build
# ------------------
# To hook into the build process

# after_build = "obsidian.build.after_build"

# To hook into the build process of other apps
# The list of apps being built is passed as an argument

# after_app_build = "obsidian.build.after_app_build"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "obsidian.notifications.get_notification_config"

# Awesome Bar
# -----------
# Extra search results: list of dicts with label, description, route, index.
# route: ["List", "ToDo"], "/desk/docs/some/page", or "https://example.com"
# awesomebar_search = ["obsidian.search.awesomebar_results"]

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"obsidian.tasks.all"
# 	],
# 	"daily": [
# 		"obsidian.tasks.daily"
# 	],
# 	"hourly": [
# 		"obsidian.tasks.hourly"
# 	],
# 	"weekly": [
# 		"obsidian.tasks.weekly"
# 	],
# 	"monthly": [
# 		"obsidian.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "obsidian.install.before_tests"

# Extend DocType Class
# ------------------------------
#
# Specify custom mixins to extend the standard doctype controller.
# extend_doctype_class = {
# 	"Task": "obsidian.custom.task.CustomTaskMixin"
# }

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "obsidian.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "obsidian.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["obsidian.utils.before_request"]
# after_request = ["obsidian.utils.after_request"]

# Job Events
# ----------
# before_job = ["obsidian.utils.before_job"]
# after_job = ["obsidian.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"obsidian.auth.validate"
# ]

# on_social_login = "obsidian.auth.on_social_login"

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

# Translation
# ------------
# List of apps whose translatable strings should be excluded from this app's translations.
# ignore_translatable_strings_from = []

_reservation_event = "obsidian.obsidion.page.reservation_control.reservation_control.notify_dashboard"
doc_events.update({
    "Stock Reservation Entry": dict.fromkeys(("on_update", "on_update_after_submit", "on_cancel"), _reservation_event),
    "Sales Order": dict.fromkeys(("on_update", "on_update_after_submit"), _reservation_event),
})

doctype_js = {
    "Sales Order": "public/js/transaction_replay.js",
    "BOM": "public/js/ai_bom.js"
}

# Scheduler for adaptive manufacturing learning (disabled by default)
# scheduler_events = {
#     "daily": [
#         "obsidian.ai_bom.run_adaptive_learning"
#     ]
# }
