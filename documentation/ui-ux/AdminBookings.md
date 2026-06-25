# Page Documentation: Admin Bookings

## Page Information
- **Page Name**: Universal Bookings Database
- **Route**: `/admin/bookings`
- **Module**: Admin Portal
- **User Role**: System Administrator
- **Access Permissions**: Authenticated Admin (Assigned `ADMIN` Role)
- **Purpose**: Provide a comprehensive, filterable list of all bookings across the platform, enabling admins to manually reassign drivers, perform cancellations, update passenger counts, or adjust base pricing records.

---

## Screen Overview
An administrative spreadsheet-style directory displaying every tour or transfer made through Singapore Tour Booking. It handles heavy data logs with speed, allowing admins to search, filter, and modify records easily.

---

## User Goals
- Quickly find individual passenger files or transaction IDs.
- Override stuck logistics statuses (e.g., mark a trip completed if a driver forgets to update the app).
- Manually process cancellations or refund adjustments for customer support queries.

---

## Actions

### Primary Actions
- **View Record**: Navigates to `/admin/bookings/:id` to inspect complete logs and edit details.
- **Manual Assignment Override**: Launches a dropdown menu to manually select and assign any registered vehicle or chauffeur to a reservation.

### Secondary Actions
- **Status Filter**: Rapidly isolate reservations by category (`Pending Approval`, `Assigned`, `In Transit`, `Completed`, `Cancelled`).
- **CSV Data Export**: Downloads filtered booking lists for financial audits.

---

## Layout Structure

1. **Dashboard Section Header**: Displays the title *"Universal Bookings Log"* and a summary of active trips.
2. **Operations & Search Row**: Horizontal alignment of status filters, search input, and a date range picker.
3. **Admin Bookings Table Grid**:
   - **Table Columns**:
     - *Booking ID / Date*: Core tracking keys and trip dates.
     - *Customer*: Client details (Name, contact phone, and account flags).
     - *Transit details*: Selected vehicle category, pick-up coordinates, destinations, and flight numbers.
     - *Partner Assigned*: Displays assigned operator, car plate, and chauffeur profile.
     - *Pricing*: Base fees, taxes, and transaction references.
     - *Status Badge*: Progress indicator (`PENDING`, `DISPATCHED`, `COMPLETED`, `CANCELLED`).
     - *Controls*: "View", "Cancel", or "Audit Log" options.

---

## Technical Specifications
- **Frontend State Variables**: `searchQuery`, `statusFilter`, `bookingsDatabase`, `selectedItemForEdit`, `currentPage`.
- **Backend APIs utilized**:
  - `GET /api/admin/bookings` (Accepts filter params `status`, `search`, and `page`).
  - `PUT /api/admin/bookings/:id` (Commits updates or manual overrides to DB).
- **Database Tables**: Directly queries and updates documents within the `bookings` collection.
