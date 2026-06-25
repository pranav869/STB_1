# Page Documentation: Fleet Profile

## Page Information
- **Page Name**: Partner Company Settings Profile
- **Route**: `/partner/profile`
- **Module**: Partner / Fleet Portal
- **User Role**: Fleet Operator / Partner Group
- **Access Permissions**: Authenticated Partner (Assigned `OPERATOR` Role, ensures `APPROVED = TRUE`)
- **Purpose**: Manage the operator's company settings: business details, contact channels, bank credentials for automated revenue splits, and operational hour adjustments.

---

## Screen Overview
A structured, corporate settings page centered on business compliance. It is split into two sections: *Business Registry Data* (Company details, business licenses) and *Payout Accounts* (Direct deposit routing information, bank codes).

---

## User Goals
- Update office phone numbers and primary depot addresses.
- Update bank details to ensure timely payouts and revenue splits from the platform.
- Review active commission rates and registration approval states.

---

## Actions

### Primary Actions
- **Save Profile changes**: Verifies and updates company contacts and details.
- **Update Bank Routing Details**: Submits bank info securely, displaying an update notice on success.

---

## Layout Structure

1. **Section Welcome Header**: Displays the title *"Company Profile"* and sub-text, *"Manage business details, office contacts, and banking routes."*
2. **Main Layout Grid (Columns: 8/12 and 4/12)**:
   - **Primary Column (8 Cols)**:
     - **Company Profile Card**: Legal Name, Registration Number, Main depot address, Contact Phone, and corporate Email.
     - **Direct Deposit Accounts Card**: Bank name, swift code, accounting routing details, and tax reference IDs.
   - **Secondary Column (4 Cols)**:
     - **Approval Details Panel**: Displays official license status, platform sign-up timestamps, active commission rates (e.g., *"Platform Commission: 12%"*), and contract links.

---

## Form Specifications

### Business Update Form
- **Fields**: Company Legal Name, Registration Code, office Address, Phone, Email.
- **Validation**: Address length controls, unique numeric structures on corporate registries.

### Payout Details Form
- **Fields**: Bank Name, account Number, Swift/BIC Code.
- **Validation**: Enforce unique numeric lengths to prevent bank rejection loops.

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/partner/profile` (Queries company details).
  - `PUT /api/partner/profile` (Saves company updates).
- **Database Tables**: Directly targets rows inside the `partner_profiles` table.
