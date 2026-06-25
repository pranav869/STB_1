# Page Documentation: Customer Dashboard

## Page Information
- **Page Name**: Customer Dashboard Hub
- **Route**: `/customer/dashboard`
- **Module**: Customer Portal
- **User Role**: Customer
- **Access Permissions**: Authenticated Customer (Assigned `CUSTOMER` Role)
- **Purpose**: Act as the customer's secure landing terminal, providing an immediate overview of scheduled travel tours, recent bookings, spending/travel stats, and direct links to start new bookings or view exclusive deals.

---

## Screen Overview
Featuring a responsive dashboard layout with a left navigation drawer in dark navy and a spacious content grid, this page welcomes the customer with real-time transit details and personalized recommendations.

---

## User Goals
- View the exact itinerary and logistics of the next upcoming trip at a glance.
- Keep track of total historical trips completed, active tickets, and packages booked.
- Instantly launch a new trip request or search vehicle rates.
- Access profile settings, view invoice details, or check existing support issues.

---

## Actions

### Primary Actions
- **Book New Journey**: Button routing the client directly to `/customer/new-booking` with the Booking widget.
- **Track Ride**: Immediate click-target on active travel cards to open live details, view assigned driver info, and monitor vehicle locations.

### Secondary Actions
- **View All Bookings**: Link routing the page directly to `/customer/bookings`.
- **View Receipt**: Displays billing and receipt details.
- **Submit Support Issue**: Redirects to the support ticket tab.

---

## Navigation
- **Previous Pages**: `/login` (Unified gateway entry) or `/` (Public front face).
- **Next Pages**: `/customer/bookings`, `/customer/new-booking`, `/customer/profile`, `/customer/support`.
- **Sidebar (Customer Portal Layout)**: Persistent left sidebar containing: `Dashboard`, `My Bookings`, `Book a Ride`, `Tour Packages`, `Support Tickets`, `My Profile`. Included logo and instant `Logout` trigger at base.
- **Header**: Top white bar displaying breadcrumbs, a notification bell icon, and user profile avatar.

---

## Layout Structure

This page is structured using a multi-row grid system for optimal division of focus:

1. **Top Metric Highlights Row (Card Grid)**:
   - *Active Bookings* status box.
   - *Total Trips* counter.
   - *Exclusive Packages* purchased.
   - *Open Support Tickets* tracker.
2. **Upcoming Trip Panel (Split Grid - Columns: 8/12 and 4/12)**:
   - **Main Card (8 Cols)**: High-priority card displaying the details of the nearest scheduled trip (Route details, Pick-up, Passengers, Date, Time, Status).
   - **Quick Actions Slate (4 Cols)**: Buttons to *Call Support*, *Download Mobile App*, *Check Airport Terminal Flights*.
3. **Recent Travel Activity Directory (Table Row)**:
   - Detailed list displaying the 5 most recent bookings, presenting *Booking Date*, *Trip ID*, *Chauffeur Type*, *Amount Paid*, and *Status Badge*.
4. **Recommended Tour Packages Carousel**:
   - Staggered horizontal list displaying luxury package catalog cards (e.g., Singapore Flyer High Tea, Night Safari Luxury Transit).

---

## Component Breakdown

### 1. Stats Highlight Metric Box
- **Purpose**: Present user accomplishments.
- **States**: 
  - *Default*: Displays high-contrast bold numeric values with minor gray descriptions.
  - *Hover*: Card lifts slightly with subtle background lighting highlights.

### 2. Live Status Badge (Active/Pending)
- **Purpose**: Map transaction and delivery status.
- **Visuals**:
  - `CONFIRMED`: Soft emerald green backdrop with deep green text (`bg-green-50 text-green-700`).
  - `PENDING`: Light amber backdrop with gold text (`bg-yellow-50 text-yellow-700`).
  - `COMPLETED`: Slate gray backdrop with dark text.

---

## Technical Data & Logic Requirements
- **Frontend State**: Manages user profile variables, active notifications count, list structures for historical rows, and pending support states.
- **Backend APIs utilized**:
  - `GET /api/customer/stats` (Fetches quantitative summaries).
  - `GET /api/customer/bookings?limit=5` (Queries recent trips queue).
  - `GET /api/customer/upcoming` (Fetches the nearest active booking doc).
- **Database Collections**: Queries from `bookings`, `users`, and `reviews` tables.
- **Empty State**: If zero upcoming bookings exist, replaces the main detail card with a placeholder showing: *"No upcoming trips. Ready to explore Singapore?"* and a prominent button to start a booking.
