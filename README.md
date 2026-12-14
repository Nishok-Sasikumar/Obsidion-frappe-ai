# Obsidion - AI Assisted ERPNext Customizations

## Project Overview

Obsidion is a footwear manufacturing and retail ERP project developed using Frappe Framework and ERPNext. I extended my existing project with AI integration, real-time communication and interactive visualizations to automate business processes and improve the user experience.

## Customizations

### 1. Live Stock Reservation Control Center

I created a custom Desk Page using `reservation_control.py`, `reservation_control.js` and `reservation_control.json` to display stock reservation details. I used Frappe ORM to fetch reservation data and registered `doc_events` in `hooks.py`. I used `frappe.publish_realtime()` and `frappe.realtime.on()` with Socket.IO to update the reservation details automatically without refreshing the page.

### 2. Transaction Replay

I created `transaction_replay.py` and `transaction_replay.js` to visualize the complete transaction flow of a Sales Order. I used `doctype_js` in `hooks.py` to add a custom button in Sales Order. Using Frappe ORM, I fetched related documents such as Stock Reservation Entries, Delivery Notes, Sales Invoices and Payment Entries. I used SVG, JavaScript timers and Frappe Dialog to implement interactive document visualization, replay controls and dependency tracking.

### 3. AI BOM Copilot - Visual Manufacturing Studio

I created `ai_bom.py` and `ai_bom.js` to integrate an AI chatbot inside the BOM form using `doctype_js` in `hooks.py`. I integrated NVIDIA NIM API to generate and modify BOMs based on natural language instructions. I used structured JSON responses, whitelisted methods and Frappe Document API to validate materials and create draft BOMs.

I also implemented interactive simulations for material cutting, virtual shoe assembly, manufacturing stock availability, cost optimization, size grading, production flow and what-if analysis using JavaScript, SVG and Canvas.
