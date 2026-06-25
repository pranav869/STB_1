# Page Documentation: Admin Reports

## Page Information
- **Page Name**: Financial Reports & Accounting Analytics
- **Route**: `/admin/reports`
- **Module**: Admin Portal
- **User Role**: System Administrator
- **Access Permissions**: Authenticated Admin (Assigned `ADMIN` Role)
- **Purpose**: Provide comprehensive accounting balances, platform commission slices, and partner payout splits to manage finance operations and revenue reporting.

---

## Screen Overview
Designed as an accounting dashboard, this page visualizes payment histories, commission averages, and partner payout ratios using charts and data tables.

---

## User Goals
- Review the platform's net margins, overall booking values, and revenue performance over weekly or monthly intervals.
- Track pending direct deposits owed to partner operators after commission deductions.
- Retrieve financial data models to export to secondary bookkeeping tools.

---

## Actions

### Primary Actions
- **Export Financial Ledger**: Downloads detailed transaction matrices and payouts in formatting optimized for Excel or CSV.
- **Process Payout Block**: Triggers direct deposit confirmations, marking partner payouts as settled in the system.

### Secondary Actions
- **Date Selector**: Switch between custom calendar spans (e.g., *"This Month"*, *"Past 30 Days"*, *"Last Quarter"*).
- **Toggle Charts**: Switch between bar, column, or line charts modeling platform performance.

---

## Layout Structure

This page is structured using a multi-row grid system for optimal division of focus:

1. **Dashboard Section Header**: Displays the title *"Financial Ledger & Revenue Insights"* alongside action buttons.
2. **Key Financial Highlights Row (4 Cards)**:
   - *Gross Revenue Value*: Total transacted booking amount.
   - *Calculated Commissions*: Slice of the total booking pools allocated to the platform.
   - *Net Income Margin*: Net platform income after expenses.
   - *Partner Payments Outstanding*: Revenue owed to operators.
3. **Primary Analytics Grid (Split Columns: 8/12 and 4/12)**:
   - **Primary Chart (8 Cols)**: Interactive bar chart displaying Gross Bookings against platform commissions (utilizing `Recharts` / `D3`).
   - **Payout Settlements Drawer (4 Cols)**: Side table displaying partner names, outstanding fees, and bank codes alongside checkboxes to settle balances.

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/admin/reports` (Retrieves transaction history, split logs, and payout balances).
  - `POST /api/admin/payouts/settle` (Updates payout ledger states).
- **Database Tables**: Directly queries documents from `bookings`, `users`, and `partner_profiles` collections.
- **Formulas & Business Logic**:
  - Gross Revenue (`GR`) = Sum of all Confirmed Transactions.
  - Commission Revenue (`CR`) = `GR` $\times$ default commission rate $C\%$.
  - Partner Outstanding Payout (`POP`) = `GR` $-$ `CR`.
