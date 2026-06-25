# Page Documentation: Fleet Bookings

## Page Information
- **Page Name**: Fleet Operator Bookings Log
- **Route**: `/partner/bookings`
- **Module**: Partner / Fleet Portal
- **User Role**: Fleet Operator / Partner Group
- **Access Permissions**: Authenticated Partner (Assigned `OPERATOR` Role, ensures `APPROVED = TRUE`)
- **Purpose**: Manage, search, assign, and track all incoming and historic transit reservations delegated to the operator's fleet.

---

## Screen Overview
Designed as an operational dispatch log with high-density table views. It provides quick access to driver schedules, trip histories, and active dispatch controls.

---

## User Goals
- Promptly assign chauffeurs and luxury vehicles to newly approved customer bookings.
- Monitor active rides, track driver progress, and handle logistics delays.
- Review historical trip logs and invoices for bookkeeping reconciliation.

---

## Actions

### Primary Actions
- **Assign Unit / Fleet Dispatch**: Launches the quick scheduling drawer on unassigned trips.
- **Reassign / Change Chauffeur**: Lets operators reassign trips if there is a flat tire, shift change, or delay.

### Secondary Actions
- **Filter Trips**: Choose status categories (`All`, `Unassigned`, `Assigned`, `Completed`).
- **Logistics Search**: Free text input to find trips by customer name or Booking ID.

---

## Layout Structure

1. **Dashboard Section Header**: Displays the title *"Logistics & Bookings"* paired with a summary, *"Manage vehicle assignments, schedule chauffeurs, and track transit logs."*
2. **Operations & Search Row**: Horizontal alignment of status filter pills, search input, and a date range picker.
3. **High-Density Bookings Table**:
   - **Table Columns**:
     - *Booking ID / Date*: Tracking number and scheduled time.
     - *Service / Duration*: Booking type details (e.g., Hourly - 4 Hrs).
     - *Route Details*: Pick-up point, destinations, and flight numbers.
     - *Client Profile*: Customer name, email, and special requests of the customer.
     - *Assigned Chauffeur*: Displays assigned driver name and vehicle plate, or an orange button to *"Assign Chauffeur"* if unassigned.
     - *Status Badge*: Progress indicator (`PENDING`, `DISPATCHED`, `COMPLETED`, `CANCELLED`).

---

## Component Breakdown

### 1. Operations Assignment Drawer
- **Purpose**: Map available drivers and vehicles to a ride.
- **Interactions**: Loads lists of active drivers and compatible vehicles, filters out on-duty chauffeurs, and updates the booking state to `ASSIGNED` on submit.

---

## Technical Specifications
- **Frontend State Variables**: `filterStatus`, `searchQuery`, `bookingsList`, `selectedBookingForAssign`.
- **Backend APIs utilized**:
  - `GET /api/partner/bookings` (Returns collections filtered by status).
  - `POST /api/partner/bookings/:id/assign` (Commits selections to database).
- **Database Tables**: Directly queries and modifies documents within the `bookings` collection.
