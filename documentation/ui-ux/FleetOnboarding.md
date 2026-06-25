# Page Documentation: Fleet Onboarding

## Page Information
- **Page Name**: Fleet Operator & Partner Onboarding
- **Route**: `/partner/onboarding`
- **Module**: Partner / Fleet Portal
- **User Role**: New Partner (Pending Verification)
- **Access Permissions**: Authenticated Partner (Assigned `OPERATOR` / `DRIVER` role, but dynamic checks see `APPROVED = FALSE`)
- **Purpose**: Guide new transportation companies through submiting legal credentials, declaring operational fleet capacities, and verifying driver compliance to gain dispatch access.

---

## Screen Overview
Designed as a structured multi-phase onboarding wizard. It restricts access to the main partner dashboard until the partner submits their company information and an administrator reviews and approves their registration.

---

## User Goals
- Complete onboarding registration steps cleanly.
- Enter company records, business numbers, and contact channels.
- Declare fleet volumes, principal garage coordinates, and driver sizes.
- Accept legal platform agreements to submit applications.

---

## Onboarding Steps

### Step 1: Corporate Details
- **Form Fields**:
  - `Company Legal Name` (Input, Required)
  - `Business Registration ID` (Input, Required, unique alphanumeric)
  - `Office Operations Phone` (Input, Required)
  - `Company Office Address` (Input, Required)

### Step 2: Capacity & Fleet Declaration
- **Form Fields**:
  - `Estimate Fleet Size` (Dropdown: 1-5 vehicles, 6-15, 16-50, 50+)
  - `Primary Vehicle Categories` (Checkboxes: Luxury Sedans, SUVs, MPVs, Minibuses, Coaches)
  - `Licensed Drivers Count` (Numeric, Input, Required)

### Step 3: Terms & Regulatory Approvals
- **Form Fields**:
  - Checkboxes verifying background checks, professional licensing compliance, and insurance standards.

---

## Component Breakdown

### 1. Verification Progress Panel
- **Purpose**: Detail the status of the application.
- **States**:
  - `UNSUBMITTED`: Displays onboarding wizard steps.
  - `PENDING`: Wizard is replaced with a clean, centered loading graphic showing: *"Your Application is Under Review"* styled with gold spinners, a tracking ID, and support numbers.
  - `REJECTED`: Displays validation issues with steps to re-submit documentation.

---

## Technical Specifications
- **Shared Contexts**: Uses `AuthContext.tsx` to read user data and update application status.
- **Backend APIs utilized**:
  - `GET /api/partner/onboarding/status` (Retrieves application review state).
  - `POST /api/partner/onboarding/submit` (Submits corporate profile details).
- **Database Tables**: Directly writes document records into `partner_applications` and updates partner status inside the `users` collection.
