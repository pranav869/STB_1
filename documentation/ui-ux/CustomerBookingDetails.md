# Page Documentation: Customer Booking Details

## Page Information
- **Page Name**: Customer Booking Details Tracker
- **Route**: `/customer/booking-details/:id`
- **Module**: Customer Portal
- **User Role**: Customer
- **Access Permissions**: Authenticated Owner (Ensures active customer ID matches the booking user ID)
- **Purpose**: Show complete details for a single booking: active vehicle dispatch status, chauffeur contact profiles, real-time route maps, detailed invoices, and help desk tools.

---

## Screen Overview
Designed as a full split-screen details page. On the left is an interactive location map, and on the right is a detailed summary showing: *Driver profile*, *Trip timeline milestones*, *Upgrade receipts*, and *Cancellation triggers*.

---

## User Goals
- View the dispatched vehicle's license plate, vehicle model, and real-time status.
- Securely contact the assigned chauffeur driver (via click-to-SMS or call links).
- Verify exact pick-up/drop-off coordinates and map pathing structures.
- Download PDF receipt files or itemized invoices for corporate travel tracking.

---

## Actions

### Primary Actions
- **Call Driver**: Instant link handler `tel:XXXX` to call the assigned chauffeur.
- **Message Chauffeur**: Quick text-link handler `sms:XXXX`.
- **Download Receipt**: Generates a standard receipt in PDF format, downloading automatically to the local machine.

### Secondary Actions
- **Back to Bookings**: Navigates back to `/customer/bookings`.
- **Report Issue**: Opens the support tab pre-populated with this specific Booking ID.

---

## Layout Structure

This page uses a classic 12-column grid to organize complex details clearly:

1. **Top Detail Banner**: Back button paired with Status Title and Booking ID (e.g., `#B-129481-SGP`).
2. **Left Column (Grid: 7/12 Cols)**:
   - **Interactive Map Card**: Custom Map component styling coordinates visually, showing the calculated route between locations.
   - **Driver dispatch box**: Image of driver, rating (e.g., `4.9 ★`), Phone Number, Vehicle Image, and License Plate (e.g., `SGP 1122X`).
3. **Right Column (Grid: 5/12 Cols)**:
   - **Trip Timeline Card**: Sequential milestone listing showing:
     - `BOOKED` (Timestamped, completed)
     - `DRIVER DISPATCHED` (State circle)
     - `IN TRANSIT` (State circle)
     - `COMPLETED` (Target destination)
   - **Itemized Invoice Ledger Card**: Complete financial invoice showing: *Base Travel Fee*, *Additional Passenger Upgrade Costs*, *Infant Seat Surcharges*, *GST Tax Line*, and *Total Charged*.
   - **Active Help Desk Accordion**: Common trip FAQ reminders.

---

## Technical Specifications
- **Frontend State Variables**: `bookingId`, `activeDetailsDoc`, `isDownloadingReceipt`, `errorMsg`.
- **Backend APIs utilized**:
  - `GET /api/customer/bookings/:id` (Returns single complete booking with driver and vehicle attachments).
  - `GET /api/customer/bookings/:id/receipt` (Generates binary PDF vector receipt layouts).
- **Database schemas fields**: Queries `bookings`, joins `users` (matching customer ID), `vehicles`, and `drivers` tables.
- **Authorization Guard**: If a user attempts to access a booking ID that belongs to another customer's account, the system redirects to `/customer/dashboard` with warning alerts: *"Access denied: credentials do not match booking records."*
