# Page Documentation: Customer Bookings

## Page Information
- **Page Name**: Customer Bookings Catalog
- **Route**: `/customer/bookings`
- **Module**: Customer Portal
- **User Role**: Customer
- **Access Permissions**: Authenticated Customer (Assigned `CUSTOMER` Role)
- **Purpose**: Provide a comprehensive archive of all scheduled, completed, and cancelled bookings, enabling the customer to manage trips, modify requests, access chauffeur details on active bookings, or start reviews for previous tours.

---

## Screen Overview
Designed as an administrative archive with advanced search and tab switches, this page handles all trip statuses gracefully. Users can filter by date ranges or booking IDs to find historic records.

---

## User Goals
- Monitor status codes for upcoming transfers (e.g., Assigned, In Progress, Dispatched).
- View total invoices, download PDF receipts for business tracking, and request copies.
- Initiate cancellations inside clear policy window limits (e.g., > 24 hours prior).
- Start reviews for previous drivers or package tours.

---

## Actions

### Primary Actions
- **View Trip Details**: Main action routing directly to `/customer/booking-details/:id` to check driver data, map routes, and monitor status.
- **Cancel Booking**: Triggers a security verification dialog before writing a cancellation update to the database.

### Secondary Actions
- **Filter Status Tabs**: Choose between `All Bookings`, `Upcoming`, `Completed`, and `Cancelled`.
- **Search Booking ID**: Instantly filters the table matching entered query strings.
- **Write Review**: Triggers an interactive modal to submit a feedback rating and text review for previous tours.

---

## Layout Structure

1. **Header & Context bar**: Displays search input field and status tabs row.
2. **Tab Filters (Pill Navigation)**: Filter records dynamically.
3. **Responsive Trips Catalog**:
   - **Row Layout (Mobile: Stacked Cards)**:
     - *Column 1*: Booking ID, Date, and Booking Type (Hourly, Tour Package, Airport Transfer).
     - *Column 2*: Route info (Pick-up details and destination drop-off).
     - *Column 3*: Chauffeur vehicle type and plate specs.
     - *Column 4*: Price with total amount, base billing variables, and payment method details.
     - *Column 5*: Logistics visual status badge (`PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`).
     - *Column 6*: Options link (`View Details`, `Cancel Ride`, `Leave Feedback`).

---

## Form Specifications

### Search & Filters Form
- **Fields**:
  - `Search query` (Input, Optional, searches against Booking ID or Location strings)
  - `Status filter` (Tab choice, Defaults to `All`)
  - `Date range` (Conditional Date pickers, Optional)
- **Validation**: Recomputes results in real-time as users type, using 150ms debounce intervals to prevent visual lag on large data loads.

---

## Technical Data & Logic Requirements
- **Frontend State**: Manages `searchQuery`, `statusFilter`, `activeBookingsList`, `isCancelModalOpen`, `selectedBookingId`.
- **Backend APIs utilized**:
  - `GET /api/customer/bookings` (Accepts filter params `status` and `search`).
  - `PUT /api/customer/bookings/:id/cancel` (Processes trip cancellations and verifies refund feasibility).
- **Database Collections**: Pulls document data from the `bookings` collection.
- **Empty State**: If zero results match filters, displays an empty illustration card with helper text: *"No bookings found matching your filters. Book a ride today!"* with a direct link to start a booking.
