# Page Documentation: Admin Vehicles

## Page Information
- **Page Name**: Global Vehicle Catalog Audit
- **Route**: `/admin/vehicles`
- **Module**: Admin Portal
- **User Role**: System Administrator
- **Access Permissions**: Authenticated Admin (Assigned `ADMIN` Role)
- **Purpose**: Provide a comprehensive directory of all vehicles registered on the platform, allowing admins to audit license plates, verify capacities, check active driver assignments, and track vehicle utilization.

---

## Screen Overview
Designed as a directory page with search filters, listing every luxury car, SUV, and van operating under partner fleets. It helps admins verify registration details, compliance, and active operational statuses.

---

## User Goals
- Verify that vehicles on the road match Singapore licensing requirements.
- Search for a vehicle by license plate or operator name for support audits.
- Flag vehicles as inactive or suspend registration if compliance documents expire.

---

## Actions

### Primary Actions
- **Suspend Registry**: Mark a vehicle as suspended, removing it from active dispatch pools until registration is resolved.
- **Search Plate / Operator**: Filter the catalog instantly by entering license plates or partner names.

### Secondary Actions
- **View Inspection Log**: Review submitted maintenance, insurance, and regulatory documents.
- **CSV Export**: Downloads a roster of all active vehicles on the platform.

---

## Layout Structure

1. **Dashboard Section Header**: Displays the title *"Global Fleet Registry"* and an aggregate count of active vehicles on the platform.
2. **Operations & Search Row**: Horizontal search input and category filter toggles.
3. **High-Density Vehicles Grid**:
   - Each card displays:
     - Vehicle category (e.g., Executive Sedan, Mercedes V-Class).
     - License plate number (e.g., `SGP 9911D`).
     - Partner operator name (identifying the company that owns and runs the vehicle).
     - Capacity details (*Seats*, *Baggage*).
     - Status Badge: Green `Available`, Orange `On-Trip`, Red `Suspended`.
     - Configuration tools to modify properties, suspend registration, or edit details.

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/admin/vehicles` (Returns a list of all vehicles across all operators).
  - `PUT /api/admin/vehicles/:id/status` (Updates a vehicle's status/suspension).
- **Database Tables**: Reads and updates documents inside the `vehicles` and `users` (partner profiles) tables.
