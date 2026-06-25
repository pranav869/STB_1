# Page Documentation: Customer Support

## Page Information
- **Page Name**: Support & Help Desk
- **Route**: `/customer/support`
- **Module**: Customer Portal
- **User Role**: Customer
- **Access Permissions**: Authenticated Customer (Assigned `CUSTOMER` Role)
- **Purpose**: Maintain client satisfaction by providing support channels, quick FAQ answers, and an online ticketing system to resolve changes, refunds, active travel questions, or system issues.

---

## Screen Overview
Designed as an easy-to-use help center divided into three clear columns: *Submit a Ticket*, *Track Open Tickets*, and *Common FAQs / Instand Chat Help*.

---

## User Goals
- Submit help requests for changes, cancellations, feedback, or invoicing issues.
- Track active responses from operators or platform administrators.
- Get fast answers to common questions without needing to submit a ticket.

---

## Actions

### Primary Actions
- **Submit Ticket**: Files a fresh help request.
- **Contact Hotline**: Direct link to the immediate help line `tel:XXXX`.

### Secondary Actions
- **Accordion Toggle**: Expand or collapse FAQ items.
- **Refresh Tickets List**: Re-queries the ticket database to check for updates.

---

## Layout Structure

1. **Dashboard Section Header**: Simple title *"Support Center"* paired with an encouraging slogan, *"How can we help you today? Our team is available 24/7."*
2. **Main Split Layout Grid (9/12 and 3/12 Columns)**:
   - **Primary Panel (Left - 9 Cols)**:
     - **FAQ Accordion Block**: Collapsible list of common questions (e.g., *"How do I cancel a booking?"*, *"What happens if my flight is delayed?"*).
     - **Create Ticket Form Card**: Detailed form fields to capture and submit help requests.
   - **Secondary Panel (Right - 3 Cols)**:
     - **Active Ticket Status Tracker**: Vertical feed showing existing tickets, category badges (e.g., `BILLING`, `LOGISTICS`), open/solved states, and response indicators.
     - **Hotline Contact Card**: Displays phone numbers, WhatsApp links, and active office addresses.

---

## Form Specifications

### Create Support Ticket
- **Fields**:
  - `Ticket Subject` (Input, Required, minimum 5 characters, alphanumeric)
  - `Topic Category` (Select Dropdown list: Booking Modification, Payment/Refund, Vehicle Issue, Technical Bug)
  - `Trip ID` (Optional selection, lists active booking codes for direct linking)
  - `Message Description` (Textarea, Required, minimum 15 characters, rich text supported)
- **Validation**: Enforce length parameters, prevent blank lines.
- **Submission Flow**: Writes to user alerts, records ticket, and displays a confirmation message: *"Ticket filed successfully! Our operators typically respond within 15 minutes."* On submit, clears input states.

---

## Technical Specifications
- **Frontend State Variables**: `subject`, `category`, `message`, `ticketList`, `activeTab`.
- **Backend APIs utilized**:
  - `GET /api/customer/tickets` (Returns support records).
  - `POST /api/customer/tickets` (Inserts ticket into DB).
- **Database Tables**: Linked directly to the `tickets` or `support` collections.
