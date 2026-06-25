# Page Documentation: Landing Page

## Page Information
- **Page Name**: Landing Page
- **Route**: `/`
- **Module**: Public Website
- **User Role**: Guest (Unauthenticated Visitor) or Authenticated Customer/Partner/Admin
- **Access Permissions**: Publicly Accessible (No Login Required)
- **Purpose**: Act as the primary digital showroom and entry funnel for the platform, engaging visitors with immersive visuals, offering transparent options, and introducing the booking widget.

---

## Screen Overview
Designed with modern, luxury-hospitality style, the landing page introduces the Singapore Tour Booking service. The core focus is to let visitors quickly start their vehicle search or explore curated Singapore tour packages with zero barrier to entry.

---

## User Goals
- Understand the primary services immediately (luxury chauffeur, tours, airport transits).
- Perform a quote search/booking query using the prominent Booking Widget.
- Explore featured Singapore tour packages (with transparent reviews and details).
- Access the secure personal account portal or sign up.

---

## Actions

### Primary Actions
- **Search Fleet / Tours**: Submitting choices via the interactive Booking Widget.
- **Discover Experiences**: CTA link scrolling directly to the Featured Experiences section.
- **Book Now / Book Journey**: Selecting highlighted action buttons inside the main hero or card items.

### Secondary Actions
- **View All Tours**: Action link showing detailed catalogs of premium Singapore tours.
- **Account Sign In / Register**: Header action button to gain access to roles-based portals.
- **FAQ Accordion Interactions**: Clicking accordions to clarify booking policies.

---

## Navigation
- **Previous Pages**: None (Entry point of the system).
- **Next Pages**: `/tours/:slug` (Card selection), `/login` (Account registration/access).
- **Related Pages**: `/customer/new-booking` (if fully authenticated, search leads directly to the dashboard).
- **Header**: Floating premium glassmorphism pill centered with links: `Home`, `Experiences`, `Fleet`, `Airport Transfer`, `About`, `Contact` and `Account` button.
- **Footer**: High-contrast, deeply saturated dark navy block showing social feeds, platform pages directory, terms details, and credit logs.

---

## Layout Structure

The page flows logically from a highly immersive header down to solid trust elements:

1. **Floating Glass Header**: Positioned 16px from top viewport. Transparent glass bubble hosting brand text, visual links, and an account connector.
2. **Hero Segment**: Large background landscape image of Singapore Skyline (Marina Bay Sands) with dark overlay (`bg-slate-900/60`). Bold header typography paired with high-impact CTA buttons.
3. **Interactive Booking Widget**: Positioning overlapping the hero boundary. 4 tabs (`Hourly`, `Daily`, `Airport Transfer`, `Tour Packages`).
4. **Why Choose Us Section**: Clean grid showing service highlights: *Premium Standards*, *Flexible Booking*, *Photography Assistance*, *Local Expertise*.
5. **Experiences Filters & Cards**: Filtering tabs with luxury marigold labels leading to tour summary cards. Each card presents high-res displays, ratings, pricing, and view details triggers.
6. **Premium Mobility Fleet Grid**: Highlights executive sedans, premium SUV variants, and VIP vans with clean imagery.
7. **Reviews & Guest Testimonials**: Fluid vertical masonry grid presenting honest feedback from global tourists.
8. **Security FAQs**: Accordions answering common pre-booking inquiries.
9. **Final CTA Panel**: Contrast banner for late-stage convert opportunities, linking back to the booking anchor.
10. **Rich Footer Block**: Clean site directory with legal credentials.

---

## Component Breakdown

### 1. Floating Header (Pill Shape)
- **Purpose**: Direct navigation.
- **States**: 
  - *Default*: Floating pill centered, semi-transparent backdrop.
  - *Active Link*: Accent indicator dot below, text pure white.
  - *Hover Link*: Smooth transition scale brightening text to $100\%$ opacity.

### 2. Booking Widget Tabs
- **Purpose**: Coordinate booking type switches.
- **Interactions**: Tab selection alters input criteria lists instantaneously, updating states gracefully with sub-millisecond delays.

### 3. Tour Selection Cards
- **Purpose**: Introduce curated events.
- **Visuals**: Hovering over the card scales the image slightly ($1.05\times$) and lifts card elevation to render deep physical depth.

---

## Forms

### Booking Search Form (Inside Widget)
- **Fields**:
  - `Pick-up Location` (Text, Required, handles auto-suggest places if configured)
  - `Drop-off Location / Hours` (Conditional based on active tab Selection, Required)
  - `Date` (HTML Date Picker, Required)
  - `Time` (Selection Dropdown, Required)
  - `Passengers / Baggage Count` (Select inputs, Defaults to 1 Pax / 0 Bags)
- **Validation Rules**: Date must not reside in the historic past (minimum is `TODAY`). Location strings must span at least 3 characters.
- **Submission Flow**: Clicking `Search Fleet` records entry parameters inside `sessionStorage`, checks active user profiles, and navigates immediately to the `New Booking` wizard.

---

## UX Flow & Interaction Design

- **User Intent**: Understand value props, perform quick search, trust security standards, navigate packages.
- **Expected User Behaviour**: Visitors typically read the massive header hero typography ➔ scroll past core choices ➔ interact with the Booking Widget ➔ deep dive on tour cards.
- **Transition Mechanics**:
  - Header hover uses 200ms ease transitions.
  - Drawer slide on mobile slides vertically with smooth structural physics.

---

## Visual Design

- **Typography**: "Playfair Display" for titles (`text-slate-900`), "Inter" for interface copy (`text-gray-500` / `white`).
- **Color Accent**: Classic Luxury Marigold `#E9A23B` for eyebrow tags and focal accents.
- **Glassmorphism**: Header uses `#0a1128/60` with a `backdrop-blur-xl` and low opacity white borders (`border-white/10`).
- **Paddings**: Generous vertical margins (`py-24`) to denote space and luxury.

---

## Responsive Behaviour
- **Desktop**: Full floating pill navigation, multi-column grids for tours and fleet.
- **Tablet**: Collapses floating header columns securely; grid wraps.
- **Mobile**: Navbar transforms into a high-density, backdrop-blurred drawer menu triggered by a touch-ready ($44\times44\,\text{px}$) hamburger button. Form fields switch to stack layouts to optimize viewport footprint.

---

## Accessibility
- **WCAG AA Compliance**: High-contrast text fields over images with a $40\%$ transparent dark layout shield.
- **ARIA Descriptors**: Used across icon buttons lacking labels in drawer headers.
- **Focus States**: High-ring focus borders on primary booking input boxes.

---

## Data & Technology Requirements
- **Frontend State**: Keeps current form inputs in local variables, then records search queries in `sessionStorage` for cross-page persistence.
- **Backend Dependencies**: Connects to CMS endpoints to request tour catalogs, pricing variables, and active fleet counts dynamically.

---

## Error Handling & Edge Cases
- **Past Date Error**: Form prevents submission of a date that has already passed, highlighting the field border in red text with a user-friendly disclaimer: *"Please choose a future date"*.
- **Empty Query**: Prevents navigation if required fields are missing, blinking the empty input boxes with orange halo fields.
- **No Available Vehicles**: Displays an empty state card inviting users to customize passenger sizes.
