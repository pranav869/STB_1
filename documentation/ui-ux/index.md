# Singapore Tour Booking — UI/UX Master Documentation Index

Welcome to the comprehensive UI/UX specification and design architecture documentation for the **Singapore Tour Booking (STB)** platform. This documentation is written to provide a precise, screen-by-screen breakdown of the entire system, enabling designers, frontend developers, backend developers, product managers, or AI agents to fully understand and build upon the application without requiring direct source code access.

---

## 🌟 Platform Overview

Singapore Tour Booking is a premium, full-featured transportation and luxury tour booking platform focused on providing world-class travel services in Singapore. The platform addresses four major user roles split across targeted portals, connected by secure REST APIs, real-time updates, and highly refined interactions.

---

## 🗺️ Portal & Page Directory

### 1. Public Website & Core Pages
- **[Landing Page](./LandingPage.md)** (`/`) - The public storefront featuring a high-end floating glassmorphism header, immersive hero imagery, and an integrated search search-and-booking widget.
- **[Tour Details](./TourDetails.md)** (`/tours/:slug`) - Immersive detailing of tour itineraries, fleet choices, highlights, pricing, and photo opportunities.
- **[Booking Flow](./BookingFlow.md)** (Embedded & Independent) - Seamless multi-step wizard for choosing vehicles, entering passenger info, adding upgrades, entering test flight data, and checking out.
- **[Login](./Login.md)** (`/login`) - Secure sign-in gateway with roles-based routing.
- **[Register](./Register.md)** (`/register`) - Unified registration gateway for Customers and Partners.

### 2. Customer Portal (`/customer`)
- **[Dashboard](./CustomerDashboard.md)** (`/customer/dashboard`) - Personal homepage summarizing active trips, stats, quick buttons, and recommended premium experiences.
- **[Bookings Collection](./CustomerBookings.md)** (`/customer/bookings`) - Direct tracking list of all upcoming, ongoing, completed, and cancelled private rides and package tours.
- **[Booking Details](./CustomerBookingDetails.md)** (`/customer/booking-details/:id`) - In-depth itinerary details, chauffeur assignment, real-time vehicle statuses, live map components, and receipt downloads.
- **[New Booking](./CustomerNewBooking.md)** (`/customer/new-booking`) - Embedded container hosting the Booking Flow wizard tailored to the customer profile.
- **[Exclusive Packages](./CustomerPackages.md)** (`/customer/packages`) - Fine selection of high-value, bespoke multicourse packages with local guide pairings.
- **[Support Desk](./CustomerSupport.md)** (`/customer/support`) - Simple tickets and guidance, including live chat hooks and contact vectors.
- **[Profile & Credentials](./CustomerProfile.md)** (`/customer/profile`) - Customer contact details, saved ride preferences, and payment accounts.

### 3. Fleet Operator & Partner Portal (`/partner`)
- **[Fleet Onboarding](./FleetOnboarding.md)** (`/partner/onboarding`) - Multi-step registration flow to register as a partner company, list operational base, and submit compliance forms.
- **[Dashboard](./FleetDashboard.md)** (`/partner/dashboard`) - Core hub presenting fleet utilization, active counts, daily revenue scales, and emergency alerts.
- **[Fleet Bookings](./FleetBookings.md)** (`/partner/bookings`) - Booking review, dispatching queue, and assignment of drivers/cars to customer reservations.
- **[Fleet Vehicles](./FleetVehicles.md)** (`/partner/vehicles`) - Operational fleet catalog with gas, maintenance status, active runs, and plate tracking.
- **[Fleet Drivers](./FleetDrivers.md)** (`/partner/drivers`) - Driver registry detailing shifts, ratings, active assignments, and contact channels.
- **[Profile Info](./FleetProfile.md)** (`/partner/profile`) - Operator profile, company credentials, bank payout systems, and setup variables.

### 4. Admin Portal (`/admin`)
- **[Admin Dashboard](./AdminDashboard.md)** (`/admin/dashboard`) - High-level metrics comprising overall booking counts, total platform gross margins, active partner rates, and performance analytics.
- **[Admin Bookings](./AdminBookings.md)** (`/admin/bookings`) - Overarching database of all reservations made on the platform with support for manual updates and adjustments.
- **[Admin Booking Details](./AdminBookingDetails.md)** (`/admin/bookings/:id`) - Global control room for a single ride, including customer info, logistics overrides, override logs, and partner logs.
- **[Admin Vehicles](./AdminVehicles.md)** (`/admin/vehicles`) - Universal control directory of all partner vehicles, licensing limits, and maintenance logs.
- **[Admin Packages](./AdminPackages.md)** (`/admin/packages`) - Platform tour packages builder with descriptions, hours, pricing sheets, and slots.
- **[Admin Customers](./AdminCustomers.md)** (`/admin/customers`) - Consolidated directory of customer profiles, login tracks, reservation lists, and flags.
- **[Admin Content](./AdminContent.md)** (`/admin/content`) - CMS control center allowing the admin to update banners, homepage details, and tour cards.
- **[Admin SEO](./AdminSEO.md)** (`/admin/seo`) - Metadata, structured snippets, open-graph tags, and indexing configurations.
- **[Admin Reports](./AdminReports.md)** (`/admin/reports`) - Deep accounting dashboards containing monthly margins, active metrics, partner cash splits, and growth scales.
- **[Admin Settings](./AdminSettings.md)** (`/admin/settings`) - Global variables, driver commission rates, tax rates, notification keys, and backup engines.

### 5. Architectural Documents
- **[Design System](./design-system.md)** - Universal typography mapping, spacing, grid systems, state animations, color tables, shadow values, card design, table details, responsive breakpoints, and accessibility.
- **[User Flows & Journeys](./user-flows.md)** - Sequential user paths (Guest, Customer, Fleet Operator, and Admin) diagrammed and structured across authentic login, validation, secure checkout, driver dispatching, routing, and operations.

---

## 🎨 Creative Theme & Aesthetic Vibe

The platform's frontend relies on a highly refined **Bespoke Luxury Visual System**:
- **Backgrounds**: Slate grays, deep charcoal dark panels, and clean premium whites with large, deliberate margins.
- **Aesthetic Attributes**: Pill-shaped outlines, micro-shadows, blurred glass backdrops with high-density `backdrop-filter: blur(20px)`, and subtle border glow.
- **Color Accent**: Classic Luxurious Marigold / Ochre Bronze `#E9A23B` representing absolute Singapore high-class hospitality.
- **Primary Font**: Elegant display typography featuring "Playfair Display" coupled with highly legible sans-serif "Inter" for interface items.

---

## ⚙️ How to Use This Documentation

1. **For Frontend Developers**: Check the **Layout Structure** and **Interaction Design** on individual screen files to write pixel-perfect Tailwind layouts. Follow the **Design System** token guidelines.
2. **For UX Designers**: Review **User Goals**, **UX Flow**, and **Responsive Behaviour** to verify seamless interaction bounds and clear visual contrast.
3. **For Backend Developers**: Inspect **Data Requirements** and **Business Logic** in each screen folder to create matched API endpoints, relational schemas, database indices, and transaction boundaries.
4. **For Product Leads**: Connect user actions with **User Flows** to verify business metrics, customer notifications, and security protocols.
