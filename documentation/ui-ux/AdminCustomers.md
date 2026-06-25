# Page Documentation: Admin Customers

## Page Information
- **Page Name**: Universal Customer Registry
- **Route**: `/admin/customers`
- **Module**: Admin Portal
- **User Role**: System Administrator
- **Access Permissions**: Authenticated Admin (Assigned `ADMIN` Role)
- **Purpose**: Manage the platform's customer accounts database, allowing admins to track customer signup trends, review individual activity histories, and flag accounts for security audits.

---

## Screen Overview
Designed as an administrative list page. It helps admins search and filter customer profiles, view user signups, check reservation histories, and manage accounts securely.

---

## User Goals
- Quickly find customer contact details to resolve support tickets.
- Review a customer's lifetime reservation history, transaction logs, and driver reviews.
- Flag or restrict accounts that violate platform policies (e.g., fraudulent payments).

---

## Actions

### Primary Actions
- **Search customer Registry**: Instantly search profiles by name, email, or telephone.
- **Toggle Account Status**: Block, suspend, or reactivate user accounts.

### Secondary Actions
- **View Reservation Logs**: Opens a modal showing the customer's previous booking history.
- **CSV Account Export**: Downloads a detailed list of registered customers.

---

## Layout Structure

1. **Dashboard Section Header**: Displays the title *"Customer Accounts Directory"* and signup metrics dashboards.
2. **Operations & Search Row**: Horizontal search input and status filter toggles.
3. **High-Density Customers Table**:
   - **Table Columns**:
     - *Customer Name*: Full name and avatar.
     - *Email Address / Phone*: Contact channels.
     - *Trips Completed*: Total count of successful bookings.
     - *Joined Date*: Account creation timestamp.
     - *Account State*: Status badge (`Active`, `Suspended`).
     - *Actions*: "View Booking History", "Edit Details", or "Suspend Account" options.

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/admin/users?role=CUSTOMER` (Returns customer accounts).
  - `PUT /api/admin/users/:id/status` (Updates user account state).
- **Database Tables**: Directly queries and updates rows in the `users` and `customer_profiles` tables.
