# Page Documentation: Admin Packages

## Page Information
- **Page Name**: Tour Package & Experiences Content Builder
- **Route**: `/admin/packages`
- **Module**: Admin Portal
- **User Role**: System Administrator
- **Access Permissions**: Authenticated Admin (Assigned `ADMIN` Role)
- **Purpose**: Create, edit, publish, and manage luxury tour packages on the platform, allowing admins to adjust pricing, configure durations, and outline itineraries.

---

## Screen Overview
An administrative form-and-list page. It lets admins manage the marketplace of available tours, adjust pricing based on seasons or demand, edit details, upload images, and set availability.

---

## User Goals
- Create new tour packages to expand the platform's collection of travel experiences.
- Edit descriptions, highlights, and itinerary milestones.
- Adjust pricing models securely (e.g., set base rates per passenger).

---

## Actions

### Primary Actions
- **Add New Tour Package**: Opens a full-screen drawer form to create a new tour package.
- **Save Changes & Publish**: Commits package updates to the database, making them visible to users on the front face of the site.

### Secondary Actions
- **Toggle Visibility**: Toggle packages between `Published` (Active) and `Draft` (Hidden).
- **Edit Itinerary**: Open sub-form fields to set schedule items.

---

## Layout Structure

1. **Dashboard Section Header**: Displays the title *"Tour Packages Selector"* and an "Add Package" action button.
2. **Catalog Table List**:
   - **Table Columns**:
     - *Image / Title*: Thumbnail image and the tour name.
     - *Price*: Base rate per passenger (e.g., *"$180 / pax"*).
     - *Duration*: Trip duration in hours (e.g., *"4 Hours"*).
     - *Languages*: Selected guides language options.
     - *Published State*: Status indicator (`Published` or `Draft`).
     - *Controls*: "Edit Details" or "Delete" options.

---

## Form Specifications

### Add / Edit Tour Package Form
- **Fields**:
  - `Tour Title` (Input, Required)
  - `Slug` (Input, Required, unique URL-friendly path, e.g., `cultural-chinatown-tour`)
  - `Short Description` (Textarea, Required)
  - `Long Content HTML/Markdown` (Rich Text area, Required)
  - `Base Price ID` (Numeric price, Required)
  - `Durations Count (Hours)` (Number, Required)
  - `Cover Image URL` (Input, Required, maps stable assets)
- **Validation**: Title and slug must be unique. Price must be a positive number.

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/admin/packages` (Returns listing list of all packages).
  - `POST /api/admin/packages` (Creates new package).
  - `PUT /api/admin/packages/:id` (Saves updates).
  - `DELETE /api/admin/packages/:id` (Deletes package).
- **Database Tables**: Directly targets rows inside the `packages` collection.
