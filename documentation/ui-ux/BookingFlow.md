# Page Documentation: Booking Flow

## Page Information
- **Page Name**: Booking Flow Wizard
- **Route**: Rendered within `/customer/new-booking` (in embedded mode) or as an independent workflow.
- **Module**: Core Core Pages / Customer Portal
- **User Role**: Guest (Unauthenticated Checkout) or Authenticated Customer
- **Access Permissions**: Public with secure pre-authorization checks.
- **Purpose**: A highly optimized, step-by-step transaction pipeline to guide users from search details to vehicle booking validation, passenger profiles, and payment receipt confirmations.

---

## Screen Overview
At the core of the service lies a multi-step form wizard (built inside `BookingFlow.tsx`). It has four specific stages with clear progress lines. It features interactive map lines (`MapComponent`) to track pick-up/drop-off points, calculate physical distances, and render pricing quotes.

---

## User Goals
- View matching luxury vehicle fleets.
- Compare capacities, luggage restraints, and upgrade options.
- Enter contact details and flight information (for airport pickups).
- Complete secure transactions using payment cards.
- Instantly verify booking status and obtain a digital booking ID.

---

## Booking Wizard Steps

### Step 1: Fleet Selection Screen
- **Overview**: Shows matching vehicles based on search criteria (Pax, bags, type).
- **Primary Action**: Click vehicle card ➔ highlights card with premium gold outline ➔ unlocks key button "Proceed to Details".
- **Empty State**: Displays when selection capacities exceed fleet properties (e.g., 20 passengers on a sedan search). Prompts: *"We suggest renting multiple cars or calling support."*

### Step 2: Passenger Details & Upgrade Options
- **Overview**: Pre-populates logged-in user profile, and includes fields for extra requirements (e.g., flight numbers).
- **Primary Action**: Click "Proceed to Checkout".
- **Fields**:
  - `Customer Name` (Input, Required)
  - `Customer Email` (Input, Required, Email pattern validated)
  - `Customer Phone` (Input, Required, Numeric pattern)
  - `Flight Number` (Input, Required on Airport Transfer bookings)
  - `Special Requests` (Textarea, Optional)

### Step 3: Secure Checkout Panel
- **Overview**: Displays total itemized cost and payment selection (e.g., mock credit card setup / stripe).
- **Primary Action**: Click "Complete Booking" (Launches secure submit sequence with rotating loader).

### Step 4: Success & Confirmation Panel
- **Overview**: Displays a success card with an animation, a reservation ID, details, and navigation prompts.
- **Actions**: Click "My Dashboard" or "Track Itinerary" to monitor active driver dispatches.

---

## Component Breakdown

### 1. Simple Multi-Step Progress Tracker
- **Purpose**: Display location in the pipeline.
- **Visuals**: Horizontal line connecting dots `1` (Select Vehicle), `2` (Enter Details), `3` (Review & Pay), and `4` (Success). Active step receives the gold solid theme `#E9A23B`.

### 2. Live Map Container (Right Sidebar)
- **Purpose**: Render route lines. Uses standard container borders. Calculates distance using latitude indexes.

---

## Technical Data & Logic Requirements
- **Frontend State**: Manages `step`, `selectedVehicle`, `customerName`, `customerEmail`, `customerPhone`, `specialRequests`, `paymentMethod`, and `bookingId`.
- **Backend APIs**:
  - `GET /api/vehicles` (Fetches available transport lists based on coordinates/pax capacity).
  - `POST /api/bookings` (Creates the booking record, triggers verification emails, and outputs a secure booking ID).
- **Database Collections**: Inserts document records directly into `bookings`.

---

## UX Flow & Interaction Design
- **Verification Loader**: Clicking the pay button disables interactive form elements, showing a gold spinning wheel with a status tag: *"Securing your ride... please do not exit"* for exactly 1500ms before showing the success screen.
- **Validation**:
  - On Step 2, email field throws a red error tooltip *"Invalid email format"* on focus exit if format fails validation.
  - Flight number field on Airport Transfer displays a warning icon showing *"Required for flight tracking"* to prevent user neglect.
- **Animations**: Standard slide-ups between steps powered by `framer-motion` to keep transitions feeling fast and responsive.
