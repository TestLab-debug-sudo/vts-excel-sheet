# VTS Manpower, Attendance & Leave Planner — Requirements

## 1. Cost & Hosting Requirements
- **₹0 Budget (Free of Cost):** No paid database server or paid hosting.
- **Dual Mode:**
  - **Live Mode:** Google Sheets (Database) + Google Apps Script (Free Web App hosting).
  - **Local Mode:** Works offline in any browser using `localStorage` + ExcelJS download.
- **Mobile & Desktop Friendly:** Fully responsive UI usable on mobile phones ("Add to Home Screen") and desktop browsers.

## 2. VTS Station Staffing & Shift Rules
- **Total Personnel Baseline:** 1 Manager | 3 Supervisors | 6 Operators (10 total).
- **24/7 Continuous Watch (3 Shifts/Day):**
  - Morning Shift: 1 Supervisor + 2 Operators
  - Evening Shift: 1 Supervisor + 2 Operators
  - Night Shift: 1 Supervisor + 2 Operators
- **Daily Minimum Manning:** 3 Supervisors + 6 Operators.
- **Shortage Recommendations:**
  - Confirmed Shortage (`Approved` leave reduces Supervisors < 3 or Operators < 6): Arrange Relief Operator immediately; if unavailable, plan Overtime (OT).
  - Potential Shortage (`Applied` / Pending leave): Prepare Relief Operator standby.

## 3. Core Functional Requirements
1. **Calendar Color View:**
   - Green: Fully Staffed (3 Sup + 6 Op)
   - Yellow: Potential Shortage (Pending Leave)
   - Red: Confirmed Shortage (Approved Leave)
   - Click any date to view staffing breakdown and approve/reject pending requests.
2. **Leave & Duty Change Management:**
   - Apply / Record **Leave** or **Duty Change** with From Date, To Date, Days, Reason, Email Sent Date, Status (`Applied`, `Approved`, `Rejected`, `Cancelled`), and Remarks.
   - Admin Approve / Reject / Cancel actions.
3. **Color-Coded Excel / Google Sheets:**
   - Automatic Conditional Formatting in Google Sheets and styled `.xlsx` download via ExcelJS:
     - `Approved` / `Present` → Green
     - `Applied` / `Pending` → Yellow
     - `Leave` / `Shortage` → Red
     - `Duty Change` → Blue
4. **Individual History & Percentage (%) (3 Months / 1 Year):**
   - Filter by individual employee and time period (**Last 3 Months**, **Last 1 Year**, **All Time**).
   - Calculate and display each person's **Leave Days**, **Duty Changes**, **Leave %**, and **Availability / Attendance %**.
5. **Graphs & Charts:**
   - **Daily Staffing & Leave Graph** (Bar Chart in Web App + Native Chart in Google Sheet).
   - **Individual Leave Breakdown Graph** (Doughnut/Bar Chart per employee).
6. **1-Click Excel (`.xlsx`) Download:**
   - Export full or individual/filtered reports as colored `.xlsx` files (including Summary % sheet).
7. **Role-Based Access & Login Security (₹0 Password Reset):**
   - **Operator:** Default view — can apply for Leave / Duty Change and view Calendar & Leave list (no Approve/Reject or Admin tabs).
   - **Supervisor (Login ID + Password):** Can approve/reject Operator requests, manage Duty Changes, and view Individual % & Graphs.
   - **Manager (Login ID + Password):** Full Admin — approve/reject all requests, manage Personnel Directory, and export Full Excel reports.
   - **Password Reset (₹0):** Stored in the `Admin_Auth` tab of Google Sheets; the Sheet owner can view or edit passwords directly in Google Drive → Google Sheets anytime at zero cost.
