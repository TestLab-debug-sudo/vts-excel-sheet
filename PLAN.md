# VTS Manpower, Attendance & Leave Planner — Implementation Plan

## Phase 1: Google Sheets Database & Apps Script Backend (`Code.gs`)
1. Create 5 structured tabs in Google Sheets automatically via `setupSpreadsheet()`:
   - `Personnel`: Staff ID, Name, Designation (Manager/Supervisor/Operator), Mobile, Email, Status.
   - `Leave_Duty_Requests`: ID, Employee ID, Name, Designation, Type (`Leave` / `Duty Change`), From Date, To Date, Days, Reason, Email Sent Date, Status (`Applied` / `Approved` / `Rejected` / `Cancelled`), Remarks.
   - `Summary_Percentage`: Dynamic `COUNTIFS` formulas computing total leave days, duty changes, and Leave % per employee.
   - `Daily_Chart`: Daily count of Approved Leaves, Pending Leaves, and Duty Changes with an embedded Google Sheets Column Chart.
   - `Admin_Auth`: Stores Manager and Supervisor Login IDs & Passwords (`manager` / `manager123`, `supervisor` / `sup123`) so the Sheet owner can view or reset forgotten passwords for ₹0.
2. Apply Conditional Formatting rules for `Approved`, `Applied`, `Leave`, `Duty Change`, `Rejected`, and `Cancelled`.
3. Expose `getVtsData()`, `saveLeaveRecord()`, `updateLeaveStatus()`, `savePersonnel()`, and `verifyRoleLogin()` to the frontend.

## Phase 2: VTS Web & Mobile Frontend (`Index.html`)
1. Preserve the exact VTS Manpower Planner layout:
   - Blue gradient header with `Apply / Record Leave`, `Export to Excel (.xlsx)`, and `Print / PDF`.
   - 4 KPI cards (`Total Personnel`, `Available Today`, `Pending Approval`, `Confirmed Approved Leaves`).
   - Tabs: `Calendar Color View`, `Leave Requests & Approvals`, `Individual % & Graphs`, `Personnel Directory`, `Shift & Staffing Rules`.
2. Add Mobile Responsiveness (media queries so calendar, KPI cards, and tables work smoothly on mobile screens).
3. Integrate **Chart.js** for:
   - Daily Leave & Duty Change Bar Chart.
   - Individual Employee Leave % Chart (with 3 Months / 1 Year / All Time filter).
4. Integrate **ExcelJS** for real `.xlsx` download with cell background colors and a `Summary_Percentage` sheet (and use Google Sheet's native `.xlsx` export URL when running live on Apps Script).

## Phase 3: Deployment & Verification
1. Save all files (`Code.gs`, `Index.html`, `REQUIREMENTS.md`, `PLAN.md`, `README.md`) in `D:\Excel Sheet New Format\`.
2. Test locally by opening `Index.html` in a browser (LocalStorage mode).
3. Deploy to Google Apps Script (`Extensions → Apps Script → Deploy → Web app`) for ₹0 live mobile access.
