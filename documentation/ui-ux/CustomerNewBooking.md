# Page Documentation: Customer New Booking

## Page Information
- **Page Name**: Customer New Booking portal
- **Route**: `/customer/new-booking`
- **Module**: Customer Portal
- **User Role**: Customer
- **Access Permissions**: Authenticated Customer (Assigned `CUSTOMER` Role)
- **Purpose**: Let logged-in customers start fresh vehicle searches and tour bookings, using pre-populated profiles and a layout optimized for fast conversions.

---

## Screen Overview
In the customer portal, this page serves as an embedded host container for the central **Booking Flow Wizard** (`src/pages/BookingFlow.tsx`), pre-populating contact details like name, email, and phone so the customer can checkout in just three clicks.

---

## User Goals
- Start a new booking without re-entering contact details.
- Calculate exact pricing quotes for Hourly rides, Airport pickups, or Day Trips.
- Select from premium vehicle categories (e.g., Luxury MPVs, SUVs, Sedans).
- Complete bookings with secure pre-authorization options.

---

## Actions

### Primary Actions
- **Search Fleet / Calculate Route**: Starts vehicle filtering after inputs are verified.
- **Select Fleet Category**: Highlights a chosen vehicle model.
- **Proceed to Payment / Book**: Finalizes checkout details and records the booking.

### Secondary Actions
- **Back to Dashboard**: Quick escape to return to the principal customer center.
- **Toggle Custom Date/Time Tabs** to view slots on upcoming holiday weekends.

---

## Layout Structure

This page is designed as a focused, single-view panel with minimal clutter:

1. **Section Welcome Header**: Displays a clean greeting, *"Plan Your Next Journey"*, alongside a sub-indicator, *"Configure transportation or select packages immediately"*.
2. **Main Workspace Container**:
   - Spans 100% width on tablet/mobile, and restricts to centered `max-w-7xl` boundaries on wide monitors.
3. **Embedded Booking Flow Wizard**:
   - Mounts the `BookingFlow` component, passing `embedded={true}` as a React prop to disable external outer full-screen headers.
   - Embeds the multi-step progress bar, vehicles catalog cards, Passenger Info (prefilled with Active Account details), and Stripe/Mock Payment panels.

---

## Form Specifications
All interactions inside this space match the fields and validation rules of the primary **Booking Flow Wizard** (`src/pages/BookingFlow.tsx`), except the contact details (Name, Email, Phone) are pre-filled using active customer context variables so the user can proceed without typing them again.

---

## Technical Specifications
- **React Components**: Renders `<BookingFlow embedded={true} />` inside a wrapper.
- **Shared Contexts**: Uses `AuthContext.tsx` to read the authenticated client profile fields.
- **State Preservation**: Saves search states to `sessionStorage` so if the page is refreshed accidentally, the user does not lose their progress.
