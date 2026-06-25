# Singapore Tour Booking — Comprehensive User Flows

This document maps the end-to-end, sequential task flows, state machines, and lifecycle transitions for every major workflow and role in the platform.

---

## 🗺️ Role Lifecycles

### 1. Guest Journey (Unauthenticated Public User)
```
[Landing Page] ➔ [Select Booking Type] ➔ [Booking Widget Entry] 
       ➔ [Search Fleet] ➔ [Redirect to Login / Register]
```
- **Context**: Visitors viewing the branding or reviewing choices.
- **Decision point**: Users can search for a route, specify hours, or choose tours without logging in. Booking completion, however, requires registration/login.
- **Exit State**: Prompts login modal or redirects to `/login` to secure the quote.

---

### 2. Customer Journey (Authenticated Client)
```
[Auth Portal] ➔ [Customer Dashboard] ➔ [Select "New Booking"] ➔ [Interactive Wizard] 
       ➔ [Secure Stripe Check Out] ➔ [Track Live Booking] ➔ [Dispatched Transit] ➔ [Complete Tour]
```
- **Context**: Logged-in premium customers booking rides or managing active trips.
- **Key Experience**: Responsive map component showing route lines, passenger lists, and driver statuses.

---

### 3. Fleet Operator / Partner Journey
```
[Public Gateway] ➔ [Apply / Fleet Onboarding Form] ➔ [Review & Admin Approval]
       ➔ [Partner Dashboard] ➔ [Manage Drivers / Vehicles] ➔ [Assign to Customer Bookings]
```
- **Context**: Local transportation companies managing chauffeur rosters and luxury vehicles.
- **Key Override**: Assign driver `X` and vehicle `Y` to upcoming booking `Z`.

---

### 4. Admin Journey (Platform Overseer)
```
[Secure Admin Login] ➔ [Admin Dashboard] ➔ [Global Systems Audit] 
       ➔ [Manage Customer Files & Operator Approvals] ➔ [Perform Revenue Splits]
```
- **Context**: Main system operator controlling platform variables, commissions, package catalogues, and SEO assets.

---

## 🔄 Core Procedural Flows

### 🔓 1. Unified Authentication Flow
Secure entrance system with roles-based destination routing:
1. **User enters credentials** in `/login`.
2. **Auth Context validates username/password** against database credentials.
3. **Decide Destination on Success**:
   - `CUSTOMER` ➔ `/customer/dashboard`
   - `OPERATOR` ➔ `/partner/dashboard` (if onboarded) or `/partner/onboarding` (if pending)
   - `ADMIN` ➔ `/admin/dashboard`
4. **Error Handling**: On wrong passwords, displays a red banner on the login card with retry capability.

---

### 📋 2. Fleet Onboarding Flow
Bypasses manual email chains using a structured compliance form:
1. **Registered Partner clicks "Become an Operator"**.
2. **Form Step 1**: Basic info (Company Name, Registration ID, Country Code, Office Phone).
3. **Form Step 2**: Fleet profile (Estimate vehicle count, primary terminal, insurance file upload).
4. **Form Step 3**: Driver declaration (Checkboxes acknowledging compliance criteria).
5. **On Submit**: Record writes to the partners collection with `APPROVED = FALSE` / `STATUS = PENDING`.
6. **Admin Review Notify**: Admin receives notice, reviews records, and triggers single-click action `APPROVE`. This sets partner status to `APPROVED` and opens access to their dashboard.

---

### 🛸 3. Interactive Multi-Step Booking Flow
The core transaction engine of the application:
1. **Step 1: Parametric Setup (Search Widget)**:
   - Selects Hourly, Daily, Airport Transfer, or Tour Package.
   - Enters Pick-up Point, Drop-off/Hours, Date, Time, Pax, and Bags.
   - Saves searches to standard client session storage (`sessionStorage.setItem('bookingSearch')`).
2. **Step 2: Fleet Matching & Selection**:
   - Compares vehicle seat/bag capacities against search criteria.
   - Filters and displays eligible models (e.g., Mercedes E-Class, Toyota Alphard) with transparent breakdown quotes.
   - User clicks vehicle card ➔ highlights border.
3. **Step 3: Passenger Details**:
   - Authenticated user profiles automatically pre-populate Name, Email, and Phone.
   - Fields remain editable for special circumstances (e.g., booking for a family member).
   - Enter special requests (e.g., infant seat, wheelchair setup, flight number if Airport Transfer).
4. **Step 4: Secure Checkout (Pre-Authorization)**:
   - Evaluates active pricing variables.
   - Displays payment gateways (credit card, saved cards).
   - Users confirm booking ➔ creates transaction entry ➔ state transitions to `CONFIRMED`.

---

### 🚗 4. Logistics and Vehicle Assignment Flow
Ensures physical cars are mapped to client bookings:
1. **Booking Completed**: Database changes trigger state setting `STATUS = UNASSIGNED`.
2. **Partner Notifications**: Onboarded partners check `/partner/bookings` and see upcoming unassigned trips.
3. **Platform Match Algorithm** selects top local match.
4. **Manual Dispatch Option**: Operator reviews trip, clicks "Assign Unit", and selects driver "Ah Seng" and vehicle "Mercedes S-Class (SGP 8888Z)".
5. **State Shift**: Sets booking status to `ASSIGNED` / `DISPATCHED`.
6. **Customer Sync**: Customer dashboard updates to show assigned driver details, vehicle specs, and plate numbers.

---

### 💳 5. Payment, Refund, and Split Flow
Coordinates ledger values:
1. **Booking Authorized**: Charges client card ➔ populates Payment History database.
2. **Refund Trigger**: If client clicks "Cancel Booking" under valid policy constraints (e.g., > 24 hours prior):
   - System updates status ➔ `CANCELLED`.
   - Admin panel records `REFUNDABLE = TRUE` ➔ returns amount safely to client profile.
3. **Admin Commission Slices**: Calculates revenue split:
   - Platform collects set commission $C\%$ configured in Admin Settings.
   - Renders split calculations inside Admin Reports panels for payouts to partner bank details.

---

### 🎫 6. Support & Conflict Tickets
Handles user inquiries:
1. **Customer opens Support panel** ➔ types ticket name, category (Booking, Refund, Vehicle, Tech), and detailed markdown issue.
2. **On Create**: Submits to database ➔ registers row state as `OPEN`.
3. **Partner / Admin Review**: Admin reviews support table, types response ➔ marks state `SOLVED` / `CLOSED`.
4. **Notification**: Emits profile indicator alert on the customer dashboard.
