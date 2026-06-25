# Page Documentation: Admin Dashboard

## Page Information
- **Page Name**: Global Administrator Dashboard
- **Route**: `/admin/dashboard`
- **Module**: Admin Portal
- **User Role**: System Administrator
- **Access Permissions**: Authenticated Admin (Assigned `ADMIN` Role)
- **Purpose**: Serve as the global control hub for the entire platform, presenting key high-level metrics like aggregate booking counts, daily platform revenue, active partner operator metrics, and growth trends.

---

## Screen Overview
Featuring a left navigation sidebar in deep navy and a spacious content dashboard, this page acts as the mission control center for Singapore Tour Booking operations, providing real-time data visualizations to manage booking lifecycles and business operations.

---

## User Goals
- Monitor platform health: active bookings count, fleet utilization, and transaction success rates.
- Track financial trends (Gross Booking Values, Net Platform Revenues, and Operator payout rates).
- Spot critical alerts that need attention (e.g., pending partner approvals, unassigned rides, or open support tickets).

---

## Actions

### Primary Actions
- **Review Application**: Link on pending partner notification cards to open approval screens.
- **Support Dispatch Controls**: Triggers manual customer vehicle assignment override dialogs on overdue alerts.

### Secondary Actions
- **Export System Analytics**: Generates Excel spreadsheets or CSV files containing the platform's financial history.
- **Filter Dashboard Metrics**: Toggle dates to change revenue trends displays.

---

## Layout Structure

This page is structured using a multi-row grid system for optimal division of focus:

1. **System KPIs Summary Grid (4 Columns)**:
   - *Total Bookings*: Count of all-time reservations.
   - *Gross Booking Value (GBV)*: Aggregate transaction volumes.
   - *Active Chauffeurs*: Number of online drivers.
   - *Client Support Tickets*: Count of open help requests.
2. **Interactive Revenue Chart Panel (Split Grid - Columns: 8/12 and 4/12)**:
   - **Primary Chart (8 Cols)**: Dynamic bar/line chart displaying monthly sales, payouts, and platform net commissions (powered by `Recharts` / `D3`).
   - **Activity Feed (4 Cols)**: Real-time, auto-refreshing feed showing live platform events (e.g., *"John Doe booked a Mercedes MPV"*, *"Driver Assigned to Trip #4451"*).
3. **Pending Partner approvals (Table Row)**:
   - Lists newly registered partner operators awaiting validation before they can view reservations or dispatch drivers.

---

## Component Breakdown

### 1. Interactive Trend Chart Card
- **Purpose**: Render financial performance over time.
- **Visuals**: Line chart mapping Total Bookings against platform revenues. Uses clear tooltips on hover to inspect individual date values.

---

## Technical Specifications
- **Frontend State Variables**: `revenueData`, `recentEvents`, `kpisObject`, `pendingPartnersList`.
- **Backend APIs utilized**:
  - `GET /api/admin/metrics` (Fetches core platform metrics and trends).
  - `GET /api/admin/partners?status=pending` (Loads partners awaiting approval).
- **Database Tables**: Directly queries from `bookings`, `users`, and `partner_applications` collections.
