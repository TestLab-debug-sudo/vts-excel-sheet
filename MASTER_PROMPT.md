# Master Prompt — VTS Manpower, Attendance & Leave Planner (₹0 Free Budget)

Build and maintain a **₹0 Cost, Mobile-Friendly Web App + Google Sheets & Apps Script** system for **VTS Manpower & Leave Planning**, saved in `D:\Excel Sheet New Format\`.

## Core Requirements
1. **Zero Cost & Dual Mode:**
   - **Live Mode:** Google Sheets (Database) + Google Apps Script Web App (`Code.gs` + `Index.html`) linked to Spreadsheet ID `1ppfxepvY2hGpoZ6Gp3WD25PfUQXJ9t8eDRKKwfl_Bqs`.
   - **Local Mode:** Works offline in any browser via `localStorage` + `ExcelJS` `.xlsx` export.
2. **VTS Station Staffing & 3-Shift Rules:**
   - Baseline: **1 Manager | 3 Supervisors | 6 Operators** (3 Shifts/Day: Morning, Evening, Night — 1 Supervisor + 2 Operators per shift).
   - Shortage alerts:
     - **Green:** Fully Staffed (3 Supervisors + 6 Operators)
     - **Yellow:** Potential Shortage (Pending `Applied` Leave)
     - **Red:** Confirmed Shortage (`Approved` Leave reduces Supervisors < 3 or Operators < 6 → Recommend Relief Operator or Overtime)
     - **Blue:** Duty Change (`From Shift → To Shift`, e.g., `Morning → Night`)
3. **Role-Based Access & ₹0 Password Reset:**
   - **Operator (Default):** Sees only Calendar Color View, Morning/Evening/Night Shift Schedule, Duty Changes, and Leave/Duty Requests (view-only + Apply Leave/Duty Change).
   - **Supervisor (Login ID + Password):** Approves/Rejects Operator requests, manages Duty Changes, views Individual % & Graphs.
   - **Manager (Login ID + Password):** Full Admin (Approve/Reject all, Personnel Directory, Full Excel Export, Individual % & Graphs).
   - **Free Password Reset:** Stored in Google Sheet `Admin_Auth` tab (`manager`/`manager123`, `supervisor`/`sup123`) so the Sheet owner can view/reset passwords at ₹0 cost.
4. **Individual History, Percentages & 3D UI:**
   - Filter by Employee and Period (**Last 3 Months**, **Last 1 Year**, **All Time**) with Leave % and Availability %.
   - **Chart.js** Daily Bar Chart & Individual Doughnut Chart + Native Google Sheets Column Chart.
   - **3D CSS Animations** (KPI card 3D tilt, Calendar cell 3D lift, 3D modal flip, 3D tab transitions).
   - **1-Year Dummy Data** preloaded across 12 months for testing.
   - **1-Click Colored Excel (`.xlsx`) Download** + `Open Google Sheet` button.
5. **Documentation:**
   - Maintain `REQUIREMENTS.md`, `PLAN.md`, `README.md`, `VTS_Plan_and_Requirements_v2.docx`, and `Google_Apps_Script_Deploy_Guide.docx` in `D:\Excel Sheet New Format\`.
