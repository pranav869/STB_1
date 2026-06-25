# Page Documentation: Fleet Vehicles

## Page Information
- **Page Name**: Fleet Vehicles Catalog
- **Route**: `/partner/vehicles`
- **Module**: Partner / Fleet Portal
- **User Role**: Fleet Operator / Partner Group
- **Access Permissions**: Authenticated Partner (Assigned `OPERATOR` Role, ensures `APPROVED = TRUE`)
- **Purpose**: Manage the operator's physical catalog of luxury vehicles, register new vehicle units, update license plates, and track maintenance and occupancy.

---

## Screen Overview
An administrative vehicle directory page. It presents a grid of the operator's physical cars (e.g., Mercedes S-Class, Toyota Alphard), displaying status details for each car like *Active*, *On-trip*, *Maintenance*, or *In-Inactive*.

---

## User Goals
- Register a newly purchased luxury car or van profile in the dispatch system.
- Change status indicators to flag a vehicle as undergoing maintenance.
- Keep track of vehicle details (licensing data, driver assignments, seating capacity).

---

## Actions

### Primary Actions
- **Add New Vehicle**: Opens a modal form to add a vehicle to the fleet.
- **Toggle Status**: Instantly changes a vehicle's status to `Maintenance` or `Available`.

### Secondary Actions
- **Search Plate Node**: Filter cards dynamically by entering a license plate ID.
- **Delete / Remove Vehicle**: Permanently removes retired vehicles from active dispatch catalogs.

---

## Layout Structure

1. **Dashboard Section Header**: Displays the title *"My Vehicle Fleet"* paired with an "Add Vehicle" button.
2. **Interactive Search & Filter bar** to quickly find vehicles by category or status.
3. **Responsive Fleet Cards Grid**:
   - Each card displays:
     - Header image of the vehicle model.
     - License plate badge (e.g., `SGP 8888Z`) and category (e.g., `Executive MPV`).
     - Capacity indicators: *Seats (e.g., "7 Seats")*, *Baggage (e.g., "5 Bags")*.
     - Status Badge: Green `Available`, Orange `On-Trip`, Red `In Maintenance`.
     - Chauffeur assignments.
     - Settings controls (Edit details, toggle status, delete).

---

## Form Specifications

### Add New Vehicle Form Modal
- **Fields**:
  - `Model Name` (Select dropdown: Mercedes E-Class, Mercedes S-Class, Toyota Alphard, Toyota Vellfire, Luxury Sedan, Minibus 13-Seater)
  - `License Plate Number` (Input, Required, alphanumeric pattern validated)
  - `Seating Capacity` (Number slider, Required)
  - `Luggage Capacity` (Number slider, Required)
  - `Hourly Base Rate` (Numeric input, Required)
- **Validation**: License plates must follow Singapore standards. Capacity values must be greater than zero.

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/partner/vehicles` (Returns complete catalog associated with the operator ID).
  - `POST /api/partner/vehicles` (Inserts new vehicle document).
  - `DELETE /api/partner/vehicles/:id` (Deletes vehicle unit).
- **Database Tables**: Directly reads and writes documents inside the `vehicles` collection.
- **Empty State**: If zero vehicles are registered, displays an empty state container showing: *"Empty Fleet. Please register your first luxury vehicle to start receiving bookings."*
