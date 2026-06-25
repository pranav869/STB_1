# Page Documentation: Fleet Drivers

## Page Information
- **Page Name**: Fleet Drivers Registry
- **Route**: `/partner/drivers`
- **Module**: Partner / Fleet Portal
- **User Role**: Fleet Operator / Partner Group
- **Access Permissions**: Authenticated Partner (Assigned `OPERATOR` Role, ensures `APPROVED = TRUE`)
- **Purpose**: Manage, roster, and update professional chauffeur drivers registered under the operator's company, tracking their shifts, license numbers, ratings, and job states.

---

## Screen Overview
An administrative chauffeur directory page. It presents cards for each registered driver, displaying real-time dispatch statuses like *On-standby*, *In-transit*, or *On-break*.

---

## User Goals
- Add newly recruited chauffeur drivers to the company dispatch system.
- Track driver ratings, historical trip counts, and client feedback.
- Monitor active driver statuses to assign incoming jobs.

---

## Actions

### Primary Actions
- **Add Driver Profile**: Opens a modal form to add a driver.
- **Update Status**: Set driver availability from Standby to On-Duty or Off-Duty.

### Secondary Actions
- **View Performance Statistics**: Expands details to show total completed trips and rating logs.
- **Remove Chauffeur**: Delete driver account connections.

---

## Layout Structure

1. **Section Welcome Header**: Displays the title *"Chauffeurs & Drivers"* paired with an "Add Driver" button.
2. **Interactive Search & Filter bar** to filter driver lists by active status or name.
3. **Drivers Catalog Grid**:
   - Each card displays:
     - Profile avatar and name.
     - License details (e.g., `Class 3 Voiceless Vocational License`).
     - Feedback rating (e.g., `4.9 ★`) and total completed trips count.
     - Active Status Badging: Solid Green `Standby`, Soft Amber `In Transit`, Dark Gray `Off duty`.
     - Controls: Edit details, toggle status, delete.

---

## Form Specifications

### Add Professional Chauffeur Form
- **Fields**:
  - `First Name` (Input, Required)
  - `Last Name` (Input, Required)
  - `Email Address` (Input, Required)
  - `Phone Number` (Input, Required)
  - `Vocational License ID` (Input, Required, unique alphanumeric)
- **Validation**: License patterns verified, mandatory field bounds enforced.

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/partner/drivers` (Returns driver list).
  - `POST /api/partner/drivers` (Creates driver record in DB).
  - `DELETE /api/partner/drivers/:id` (Permanently deletes driver profile).
- **Database Tables**: Directly queries and updates documents inside the `drivers` collection.
