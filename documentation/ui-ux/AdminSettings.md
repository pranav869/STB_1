# Page Documentation: Admin Settings

## Page Information
- **Page Name**: Global System Settings & Variables
- **Route**: `/admin/settings`
- **Module**: Admin Portal
- **User Role**: System Administrator
- **Access Permissions**: Authenticated Admin (Assigned `ADMIN` Role)
- **Purpose**: Manage the platform's global variables: partner commission percentages, GST tax rates, security rules, notification triggers, and database backup routines.

---

## Screen Overview
An administrative settings-panel workspace. It lets admins manage system-wide variables securely through a structured interface, showing success feedback and audit confirmations on change.

---

## User Goals
- Update the default partner commission rate (e.g., adjust the platform's transaction fee split).
- Configure active GST tax percentages to comply with Singapore tax policies.
- Set up automatic backup intervals to protect platform data.

---

## Actions

### Primary Actions
- **Apply Surcharges / Commission Rates Changes**: Commits updated variables across the platform.
- **Trigger Backup**: Creates an immediate, secure database snapshot available for download.

### Secondary Actions
- **Toggle SMTP Email Notifications**: Turn notifications for bookings, payouts, or tickets on or off.
- **Restore Defaults**: Resets configurations to stable system baselines.

---

## Layout Structure

This page uses a grid layout divided into functional modules:

1. **Section Welcome Header**: Displays the title *"Universal System Variables"* and global status indicators.
2. **Settings Grid (Split Columns: 6/12 and 6/12)**:
   - **Column 1 (Operational Constants)**:
     - **Commissions & Surcharges Card**: Standard system percentage sliders (e.g., default $15\%$ platform cut) and Airport Pick-up flat surcharges.
     - **Government Taxes Card**: GST fields (e.g., set to $9.0\%$) and invoice formatting options.
   - **Column 2 (Communications & Backups)**:
     - **Automated Alerts Card**: Toggle switches to configure email notices for bookings, driver assignments, payouts, and customer support.
     - **Database Backups Card**: Triggers manual database snapshot generations and logs historical backups.

---

## Form Specifications

| Field Name | Variable Name | Range / Constraints | Expected System Action |
| :--- | :--- | :--- | :--- |
| **Partner Commission %** | `PLATFORM_COMM_RATE` | $5\%$ to $35\%$ | Adjusts transaction payouts dynamically |
| **Airport Pickup Surcharge**| `AIRPORT_SURCHARGE` | $0.00$ to $150.00$ SGD | Appends flat fee to Airport bookings |
| **GST Tax Percentage** | `GST_TAX_RATE` | $0.0\%$ to $15.0\%$ | Modifies invoice tax line calculations |
| **Auto Backup Frequency** | `BACKUP_INTERVAL` | Hourly, Daily, Weekly | Triggers secure data snapshots |

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/admin/settings` (Returns global settings variables).
  - `PUT /api/admin/settings` (Updates runtime variables).
  - `POST /api/admin/backups` (Generates a secure database snapshot file).
- **Database Tables**: Directly queries and updates rows in the `global_settings` table.
- **Security Check**: Changing critical financial variables requires verification checks and logs the change to system audit trails.
