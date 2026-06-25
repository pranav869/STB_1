# Page Documentation: Admin Booking Details

## Page Information
- **Page Name**: Global Booking Override Center
- **Route**: `/admin/bookings/:id`
- **Module**: Admin Portal
- **User Role**: System Administrator
- **Access Permissions**: Authenticated Admin (Assigned `ADMIN` Role)
- **Purpose**: Serve as a high-level control room for a single reservation, allowing administrators to edit passenger details, adjust coordinates, override driver assignments, review transition audit logs, or issue full refunds.

---

## Screen Overview
Designed as a full-page control split panel. The left side handles physical logistics updates and chauffeur routing, while the right side displays core accounting entries, transaction data, and refund logs.

---

## User Goals
- Overrule partner dispatch assignments during emergencies (e.g., driver breakdowns).
- Manually edit date and time targets for customers if travel plans change.
- Review historical transaction IDs, system event logs, and status transitions.
- Authorize refunds on cancellation requests.

---

## Actions

### Primary Actions
- **Update Assignment**: Manual dropdown tool to assign a driver and vehicle from any operator registry.
- **Process Refund**: Cancels the booking and returns pre-authorized funds to the customer.

### Secondary Actions
- **Edit Details**: Opens fields to update passenger info, date/time, and flight details.
- **Back to Bookings**: Navigates back to the main bookings table.

---

## Layout Structure

This page is structured using a multi-row grid system for optimal division of focus:

1. **Header Details Row**: Displays Back Button paired with Status Title, Tracking Code (e.g., `#B-99818`), and the date of the booking.
2. **Main Split Layout Grid (8/12 and 4/12 Columns)**:
   - **Primary Column (Left - 8 Cols)**:
     - **Trip & Passenger File Card**: Displays customer contact info and lets admins edit dates, pick-up points, passengers, and special requests.
     - **Chauffeur Dispatch Override Card**: Displays the assigned partner operator, chauffeur details, and vehicle license plate. Includes dropdowns to override these values.
     - **System Audit Log Feed**: Vertical feed showing chronological system events (e.g., *"Booking Authorized by customer"* ➔ *"Operator Assigned Driver"* ➔ *"Admin modified pick-up time"*).
   - **Secondary Column (Right - 4 Cols)**:
     - **Financial Transaction Card**: Displays base fees, upgrades, platform commissions split calculations, and transaction references.
     - **Admin Override Actions Card**: Prominent custom buttons to *Cancel Trip*, *Force Complete Event*, or *Send Customer Notice*.

---

## Technical Specifications
- **Frontend State Variables**: `bookingId`, `bookingDetailsDoc`, `availableOverrideDrivers`, `availableOverrideVehicles`, `isSubmittingOverride`.
- **Backend APIs utilized**:
  - `GET /api/admin/bookings/:id` (Loads single complete booking with customer, vehicle, and driver details).
  - `PUT /api/admin/bookings/:id/override` (Commits manual logistics edits to DB).
  - `POST /api/admin/bookings/:id/refund` (Triggers payment refund and sets status to `CANCELLED`).
- **Database Tables**: Directly queries and updates documents inside `bookings`, `users`, `drivers`, and `vehicles` collections.
- **Audit Logs tracking**: Transitions are logged to the `audit_logs` collection, tracking `user_id` (admin), `old_state`, `new_state`, and `timestamp`.
