# Page Documentation: Tour Details

## Page Information
- **Page Name**: Tour Details
- **Route**: `/tours/:slug`
- **Module**: Public Website / Core Pages
- **User Role**: Guest (Unauthenticated Visitor) or Authenticated Customer/Partner/Admin
- **Access Permissions**: Publicly Accessible (No Login Required)
- **Purpose**: Present an immersive, highly curated breakdown of a single tour package, displaying galleries, pricing structures, review ratings, hourly schedules, and an immediate check-out booking initiator.

---

## Screen Overview
The Tour Details page represents the main conversion stage for booking vacation packages (e.g., Night Safari, Cultural Chinatown Tour, Marina Bay Luxury Ride). It combines emotional visual cues with highly transparent logistics details (passenger capacity, bag volume, duration, languages spoken).

---

## User Goals
- View high-resolution photos and detailed descriptions of a Singapore tour.
- Understand exactly what is included and excluded in the pricing.
- Review schedules, duration, and meet-up milestones.
- Read real reviews from previous guests.
- Start the booking check-out process with selected dates, passengers, and optional tour upgrades.

---

## Actions

### Primary Actions
- **Book This Tour**: Initiates the integrated booking drawer/flow for this specific tour package.
- **Select Date & Passengers**: Interactive panel to customize the tour parameters before checkout.

### Secondary Actions
- **Check Inclusions/Exclusions**: Switching detail tabs to verify logistics bounds.
- **Back to All Tours**: Navigates back to the landing page tour portfolio section.
- **Share Tour / Bookmark**: Copies the page link or adds to favourites (if logged-in customer).

---

## Navigation
- **Previous Pages**: `/` (Landing Page)
- **Next Pages**: `/customer/new-booking` (if authenticated, embedding the booking flow with preselected parameters) or `/login` (to secure booking credentials).
- **Header**: Floating premium glassmorphism header, consistently accessible.
- **Footer**: Standard high-contrast, deeply saturated dark footer.

---

## Layout Structure

1. **Floating Glass Header**: Aligned across the top, maintaining global navigation routes.
2. **Immersive Hero Banner**: Displays a premium high-resolution image of the destination with a subtle dark wash overlay, featuring the tour name in a dramatic Playfair serif.
3. **Bento Grid Media Gallery**: Floating collage layout showcasing multiple photos of highlights, photo spots, and private transport vehicles.
4. **Main content Split Layout**:
   - **Left Column (Primary Info - 65% width)**: Tabbed detail cards containing the *Tour Overview*, *Detailed Itinerary Milestones*, *Included Services*, and *Operator Notes*.
   - **Right Column (Sticky Booking Sidebar - 35% width)**: Sticky white card featuring pricing scales, a live calendar selector, customer pax inputs, and the "Book This Tour" primary check-out trigger.
5. **Guest Reviews & Feedback**: Highlights ratings, individual feedback blocks, and travel category breakdowns.
6. **Related Tours Carousel**: Promotes alternative experiences to keep the user engaged.

---

## Component Breakdown

### 1. Sticky Pricing & Booking Sidebar
- **Purpose**: Guide conversion.
- **States**: 
  - *Default*: Sticks to view as user scrolls. Displays cost per pax.
  - *Updating state*: When pax count increases, total sum calculates instantly in real-time.

### 2. Tabbed Detail System
- **Purpose**: Maintain page length constraints by collapsible blocks.
- **Interactions**: Tab buttons trigger switching panel visibility smoothly.

---

## Forms

### Precheck Booking Form
- **Fields**:
  - `Select Tour Date` (Calendar picker, Required)
  - `Number of Guests` (Dropdown counter, Required, restricts options to max capacity)
  - `Select Chaperone Language` (Dropdown option: English, Mandarin, Malay)
- **Validation Rules**: Date must reside beyond the minimum required advance notice window (typically $\ge 24\,\text{hours}$).
- **Submission Flow**: Writes parameters to sessionStorage, checks user context, and triggers the checkout process.

---

## UX Flow & Interaction Design
- **Expected Behaviour**: Users review destination pictures ➔ confirm itinerary schedules ➔ verify inclusions ➔ input dates and passenger counts to see the final quote ➔ proceed to checkout.
- **Interactions**: Minor scale transitions on gallery image hovers, smooth state changes on content tab switches.

---

## Visual Design
- **Typography**: "Playfair Display" for titles (`text-slate-900`), "Inter" for prose (`text-gray-500`).
- **Icons**: Lucide icons (`Clock` for duration, `User` for maximum guest size, `Globe` for language details).
- **Colors**: Background white, offsets in light gray (`bg-slate-50`). Margins spacious (`mb-16`).

---

## Responsive Behaviour
- **Desktop**: Two-column layout with sticky booking sidebar on the right.
- **Tablet**: Sidebar drops beneath the main description body, forming a banner.
- **Mobile**: Full single-column flow, booking sidebar transforms into a floating bottom bar containing a prominent "Book from $X" action button.

---

## Data & Technology Requirements
- **Frontend State**: Manages selected date, pax quantity, selected upgrades, and active view tab.
- **Backend Dependencies**: Retrieves individual tour package assets matching the `:slug` path parameter, querying pricing structures, capacity caps, and review data.
- **Database Tables**: Linked directly to the `packages` and `reviews` collections.
- **Frontend URL Path**: `/tours/:slug`
