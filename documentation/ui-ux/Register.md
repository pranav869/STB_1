# Page Documentation: Register

## Page Information
- **Page Name**: Registration Sign-Up Center
- **Route**: `/register`
- **Module**: Public Website / Authentication
- **User Role**: New Audience (Client, Transit Operators, Chauffeur Driver applicants)
- **Access Permissions**: Publicly Accessible (Auto-redirects out if active token exists)
- **Purpose**: Let visitors create secure accounts, capture profiles, select roles, and initialize onboarding tracks.

---

## Screen Overview
A cohesive, multi-step registration card designed with clean, high-contrast inputs. It lets users choose their role (e.g., Customer or Partner Operator/Driver) and configures their account workspace based on that selection.

---

## User Goals
- Register as a regular customer to book rides, select tours, and track itineraries.
- Register as an operator/driver to list corporate fleets and access job dispatch boards.
- Formulate secure login credentials.

---

## Actions

### Primary Actions
- **Create Account**: Submits Form fields for registration.

### Secondary Actions
- **Select Role**: Switch tabs between `Customer` and `Partner (Fleet Operator/Driver)`.
- **Sign In Link**: Quick routing link back to `/login`.

---

## Layout Structure

1. **Brand Identity Header**: Centered display title *"Create Your Account"* paired with a clean subtitle *"Join Singapore Tour Booking to schedule and manage elite transfers"* inside a central panel.
2. **Interactive Role Selector**: A two-tab pill selector with options: `Customer Profile` or `Fleet Partner`. Focus outline matches Gold Lux highlights (`#E9A23B`).
3. **Responsive Dynamic Inputs Panel**:
   - `First Name` & `Last Name` (Inline side-by-side on desktop, stacked on mobile).
   - `Email Address` & `Phone Number`.
   - `Password` & `Confirm Password`.
4. **Agreements Checkbox**: Option to opt-in for marketing emails and accept terms of service.
5. **Primary submit button**: Prominent card baseline button with text: *"Sign Up Now"*.
6. **Support Footer**: Redirect links back to Login page or help desk.

---

## Form Specifications

| Field Name | HTML Input Type | Required | Unique Validation Rule |
| :--- | :--- | :--- | :--- |
| **First Name** | `text` | Yes | Minimum 2 characters, alphabetic characters only |
| **Last Name** | `text` | Yes | Minimum 2 characters, alphabetic characters only |
| **Email Address** | `email` | Yes | Standard pattern check (`user@domain.com`) |
| **Phone Number** | `tel` | Yes | Standard telephone regex validation, minimum 8 characters |
| **Password** | `password` | Yes | Minimum 8 characters, must contain 1 numeric character |
| **Confirm Password**| `password` | Yes | Must match `Password` field exactly |
| **Terms Checkbox** | `checkbox` | Yes | Must be Checked (`true`) |

---

## UX Flow & Interactions

- **Expected User Behaviour**: Select role ➔ fill physical details ➔ type and verify passwords ➔ agree to terms ➔ click sign up.
- **Success Redirect State**: On completion, displays a checkout message: *"Account Created! Redirecting to login portal..."* and routes to `/login` after exactly 1000ms.
- **Animations**: Selected role card features a border transition with micro-ripple animations.
- **Form Safety**: Form submission button is disabled until all required fields pass client-side regex check lines.

---

## Technical Specifications
- **Context Integration**: Uses `AuthContext.tsx`.
- **Backend Service APIs**: `POST /api/auth/register` (transfers `first_name`, `last_name`, `email`, `phone`, `password`, `role`).
- **Database Side-Effects**: Inserts document records directly into `users` table with standard default values.
- **Security Check**: Enforces server-side password hashing before database write operations.
