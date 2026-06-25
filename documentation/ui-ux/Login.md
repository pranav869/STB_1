# Page Documentation: Login

## Page Information
- **Page Name**: Authentication Login Gateway
- **Route**: `/login`
- **Module**: Public Website / Authentication
- **User Role**: Unauthenticated Visitors (Guest, Customer, Partner, Admin)
- **Access Permissions**: Public (Restricted for already logged-in users; auto-redirects out if active token exists)
- **Purpose**: Verify user credentials, authenticate profiles via `AuthContext`, and redirect users to their assigned dashboards based on role profiles.

---

## Screen Overview
Designed as an elegant, minimalist card positioned over a solid charcoal viewport or deep navy accent layer, the Login page is optimized for fast load times, clear feedback, and secure credential handling.

---

## User Goals
- Securely log into an existing user account.
- Select a clear destination role if different profiles exist.
- Navigate to registration profiles if the user lacks credentials.
- Trigger password recovery if credentials are forgotten.

---

## Actions

### Primary Actions
- **Sign In**: Submits the login form to authenticate.
- **Forgot Password**: Link opening the password recovery dialog.

### Secondary Actions
- **Sign Up / Register**: Link redirecting to `/register` for new users.
- **Toggle Password Visibility**: Icon interaction to show/hide the password input field.

---

## Layout Structure

1. **Center Column Content**: Fully responsive, centered card container.
2. **Product Logo Header**: Brand identity with dark text and luxury gold accents: `STB.`.
3. **Card Body**:
   - Title: *"Welcome Back"* (in refined Playfair serif).
   - Subtitle: *"Log in to access your dashboard"* (in Inter light gray text).
   - Form Inputs (Email, Password).
   - "Remember Me" checkbox paired with "Forgot Password" link.
   - Primary submit button.
4. **Card Footer**: Inline text: *"New to Singapore Tour Booking? Create an account"* leading to `/register`.

---

## Form Specifications

### Login Form
- **Fields**:
  - `Email Address` (`type="email"`, Required, checks standard format).
  - `Password` (`type="password"`, Required, minimum length 6 characters).
  - `Remember Me` (`type="checkbox"`, Optional).
- **Validation Rules**: Email field validates format pattern (contains `@` and `.`). Password must contain characters before submission is permitted.
- **Error States**: Entering invalid email patterns changes form boundary color to red with supporting helper text: *"Invalid email pattern structure"*.
- **Submission Sequence**: Shows inline loading state "Signing in..." and disables inputs during execution. On success, redirects to the user's role-based dashboard.

---

## UX Flow & Interaction Design

- **User Intent**: Fast entrance to customer/partner dashboard, clear password entry.
- **Behavior Outcome**: On successful auth, retrieves JWT token and queries role. Redirects:
  - `CUSTOMER` ➔ `/customer/dashboard`
  - `OPERATOR` / `DRIVER` ➔ `/partner/dashboard`
  - `ADMIN` ➔ `/admin/dashboard`
- **Interactions**: Button hover effects, password visibility toggles, and shake animations on validation failures.

---

## Accessibility
- Tab navigation cycles sequentially through: *Email* ➔ *Password* ➔ *Remember Me* ➔ *Forgot Password* ➔ *Sign In* ➔ *Register Link*.
- ARIA label tags applied to password visibility toggles.
- Contrasts match a WCAG AA ratio $\ge$ 4.5:1.

---

## Data & Technology Requirements
- **Context API Used**: `AuthContext.tsx`
- **APIs Triggered**: `POST /api/auth/login` (passes email and password).
- **Frontend State Variables**: `email`, `password`, `errorMessage`, `isLoading`.
