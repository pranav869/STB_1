# Page Documentation: Customer Profile

## Page Information
- **Page Name**: Customer Profile & Preferences
- **Route**: `/customer/profile`
- **Module**: Customer Portal
- **User Role**: Customer
- **Access Permissions**: Authenticated Customer (Assigned `CUSTOMER` Role)
- **Purpose**: Let users manage personal contact information, set luxury travel preferences, review account verification, and securely update login credentials.

---

## Screen Overview
An attractive, structured account page centering two core work sections: *Personal Details* (Profile picture, Name, Email, Phone, Preferred Language) and *My Travel Preferences* (Child seat, luggage layout choices, pre-cooled mineral water brand).

---

## User Goals
- Update contact details in real-time, ensuring operators have the correct phone number.
- Configure default travel preferences to automate upgrades on future bookings.
- Change passwords or update login credentials securely.

---

## Actions

### Primary Actions
- **Save Changes**: Submits contact and travel preference forms, showing a success message on update.
- **Update Password**: Validates and submits password changes.

### Secondary Actions
- **Toggle Preferences**: Click option checkmarks (e.g., *"Prefers English Speaking Chauffeur"*).
- **Log Out**: Instantly terminates active cookies/session tokens and redirects to the landing page.

---

## Layout Structure

1. **Dashboard Section Header**: Elegant title *"Profile Settings"* paired with an explanatory sub-topic, *"Manage your contact details, preferences, and security."*
2. **Main Layout Grid (Columns: 8/12 and 4/12)**:
   - **Primary Column (8 Cols - Forms)**:
     - **Personal Info Card**: First name, Last name, Email, Phone number, and Preferred Language dropdown.
     - **Travel Preferences Card**: Checkbox list of default amenities or upgrades (silent ride mode, toddler seat pre-select, extra luggage handling).
   - **Secondary Column (4 Cols - Security & Verification)**:
     - **Account Security Card**: Old password, New password, and Verify password inputs.
     - **Identity Status Box**: Displays green verification status checkmark, profile completion meter, and sign-up date details.

---

## Form Specifications

### Personal Information Form
- **Fields**: First Name, Last Name, Email, Phone number, Preferred Language.
- **Validation**: Name length caps, structural regex verification for emails, numeric limits on phone inputs.

### Security / Password Form
- **Fields**: Current Password, New Password, Verify Password.
- **Validation**: Current password must match active auth details. New password must span $\ge 8\,\text{characters}$ and differ from the old password.

---

## Technical Specifications
- **Shared Contexts**: Uses `AuthContext.tsx` to read, verify, and update the active user profile object.
- **Backend APIs utilized**:
  - `GET /api/customer/profile` (Queries user profile documents).
  - `PUT /api/customer/profile` (Submits form fields update).
  - `POST /api/customer/security/password` (Handles secure password changes).
- **Database Tables**: Directly targets updates at rows inside the `users` and `customer_profiles` tables.
