# Page Documentation: Customer Packages

## Page Information
- **Page Name**: Exclusive Tour Packages Directory
- **Route**: `/customer/packages`
- **Module**: Customer Portal
- **User Role**: Customer
- **Access Permissions**: Authenticated Customer (Assigned `CUSTOMER` Role)
- **Purpose**: Present curated, luxury, multi-destination vacation packages directly to registered users with exclusive pricing, special slots, and streamlined booking.

---

## Screen Overview
An attractive, bento-inspired display catalog of high-class private tour packages. It organizes tours by type (e.g., *Sights & Heritage*, *Luxury Shopping*, *Culinary & Local Dining*) and displays transparent pricing, reviews, and duration details on clean visual cards.

---

## User Goals
- Explore exclusive excursions and private tour options.
- Review transparent schedules, included services, and local guide credentials.
- Directly book a package using saved account profiles and payment cards.

---

## Actions

### Primary Actions
- **Book Now**: Triggers immediate parameters pre-load, routing the user to checkout with details pre-filled.
- **View Specifications / Experience Details**: Routes directly to custom `/tours/:slug` path to evaluate photo galleries, schedules, and reviews.

### Secondary Actions
- **Filter Packages**: Quick-toggle filter pills (*Heritage*, *Adventure*, *Food & Dining*, *Nature*).
- **Search Catalog**: Input text box to find titles instantly.

---

## Layout Structure

Designed for visual impact, prioritizing high-resolution imagery and clear copy:

1. **Dashboard Section Header**: Elegant title *"Curated Singapore Packages"* paired with a summary, *"Exclusive tours with local guides, luxury transit, and curated stops."*
2. **Tabbed Filter Row**: Centered pills styled with rounded-full shapes, turning gold (`bg-[#E9A23B]`) on active selection.
3. **Exploratory Bento Grid (Multi-row)**:
   - Displays multiple visual package cards.
   - Each card features:
     - Header image with a gradient overlay.
     - Rating star (e.g., `4.85 ★`).
     - Large package title (e.g., *"Luxury Marina Bay & Skyline Cruise"*).
     - Informational badges: *Duration (e.g., "6 Hours")*, *Language (e.g., "English/Mandarin")*, *Chauffeur Type*.
     - Price block (e.g., *"From $280/person"*).
     - Inline Button: *"Explore"* or *"Book Now"*.

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/customer/packages` (Returns listing list of all active packages).
- **Database Tables**: Directly queries the `packages` collection.
- **Empty State**: If zero results match filters, displays an empty illustration card with helper text: *"More private tours are on the way! Please adjust your filters."*
