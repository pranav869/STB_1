# Page Documentation: Fleet Dashboard

## Page Information
- **Page Name**: Partner & Fleet Dashboard Hub
- **Route**: `/partner/dashboard`
- **Module**: Partner / Fleet Portal
- **User Role**: Fleet Operator / Partner Group
- **Access Permissions**: Authenticated Partner (Assigned `OPERATOR` Role, ensures `APPROVED = TRUE`)
- **Purpose**: Serve as the central management hub for local transit partners, offering real-time monitoring of fleet status, vehicle tracking metrics, daily revenue charts, and unassigned booking alerts.

---

## Screen Overview
Featuring a responsive dashboard layout with a dark navy sidebar and spacing metrics, this page serves as an operations center. It provides instant visibility into active vehicle rides, unassigned bookings, revenue performance, and dispatch actions.

---

## User Goals
- Monitor active vehicles currently in transit or dispatched on trips.
- Rapidly check the roster list for unassigned incoming rides needing drivers.
- Track business analytics, aggregate revenue sales, and average guest ratings.
- Access rosters, drivers, and vehicles quickly.

---

## Actions

### Primary Actions
- **Assign Driver & Vehicle**: Opens the assignment drawer directly on unassigned incoming bookings to schedule cars and chauffeurs in seconds.
- **Toggle Driver State**: Set driver profiles from `Standby` to `Active` or `Off-duty`.

### Secondary Actions
- **View All Bookings**: Routes the page directly to `/partner/bookings`.
- **Add Vehicle**: Fast navigation routing directly to the vehicle registry page.

---

## Layout Structure

Designed for high-intensity tracking and clear focus:

1. **Top Metric Cards Row (4 Columns Grid)**:
   - *Active Trips*: Count of vehicles currently in transit.
   - *Fleet Utilization*: Continuous bar showing percentage of cars on active jobs.
   - *Today's Revenue*: Current sales with comparison indicators.
   - *Unassigned Bookings Alert*: Critical count highlighting outstanding trips.
2. **Main Split Workspace (Columns: 8/12 and 4/12)**:
   - **Primary Panel (Left - 8 Cols)**:
     - **Unassigned Trips Dashboard Table**: Detail list of newly created reservations needing a vehicle assignment, displaying *Booking ID*, *Trip Date*, *Route*, *Pax Size*, and a prominent *Assign fleet* action button.
   - **Secondary Panel (Right - 4 Cols)**:
     - **Driver Operations Roster Card**: List of all registered chauffeurs with modern visual tags representing *Online*, *On-Job*, or *Offline* status.
     - **Platform Commissions widget**: Highlights the partner's share of recent transactions.

---

## Component Breakdown

### 1. Active Status Tracker badging
- **States**:
  - `ACTIVE`: Solid emerald status circle with an animated wave effect.
  - `STANDBY`: Calming blue status dot.
  - `OFF-DUTY`: Dull gray status dot.

### 2. Assignment Drawer (Overlapping Right Overlay)
- **Purpose**: Select driver and car for a booking.
- **Interactions**: Sliding in from the right viewport, it displays dropdown selectors listing only *Available* drivers and compatible vehicles, preventing scheduling conflicts.

---

## Technical Specifications
- **Frontend State Variables**: `activeTripsCount`, `unassignedBookings`, `driverStatusesList`, `isAssignmentDrawerOpen`.
- **Backend APIs utilized**:
  - `GET /api/partner/stats` (Fetches daily aggregates, capacity gauges, and summaries).
  - `GET /api/partner/bookings?unassigned=true` (Loads incoming reservations needing dispatch).
- **Database Tables**: Directly reads and updates documents inside `bookings`, `vehicles`, and `drivers` collections.
- **Empty State**: If all upcoming rides are fully assigned, the unassigned table displays an empty card showing: *"Awesome! All scheduled rides have been assigned Chauffeurs."*
