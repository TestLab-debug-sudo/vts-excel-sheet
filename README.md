# Attendance & Leave Management System (₹0 Free Budget)

## 1. Requirements
1. **Zero Cost (₹0):** Must run without any separate database (MySQL/MongoDB) or hosting (VPS/Hosting) costs.
2. **Mobile & Web Access:** Must be a mobile-responsive website so everyone can use it like an app directly from their mobile phone.
3. **Attendance & Leave Tracking:**
   - Daily attendance recording (**Present, Leave, Duty Change, Half-Day** + In-Time / Out-Time).
   - Employees can **Apply for Leave / Duty Change**; Admin can **Approve / Reject** them.
4. **Excel / Google Sheets Integration + Color Coding:**
   - **Present** → `Green`
   - **Leave** → `Red`
   - **Duty Change** → `Blue`
   - **Half-Day / Pending** → `Yellow`
5. **Previous History & Individual Percentage (%):**
   - Option to check past leave history (**3 Months / 1 Year / All Time**) per individual.
   - Automatic calculation of each individual's **Leave %** and **Attendance %**.
6. **Graphs / Charts & Excel Download (`.xlsx`):**
   - **Bar Graph** for daily attendance counts (on the website + in Google Sheet).
   - **Individual Chart** for per-person leave details.
   - **1-Click Excel (`.xlsx`) Download** (with color coding + percentages + chart).

---

## 2. Implementation Plan
1. **Create Google Sheet:** Create a Google Sheet with 4 tabs: `Attendance`, `Leave_Requests`, `Summary`, and `Daily_Chart` (existing Excel data can also be imported into this).
2. **Backend (`Code.gs`):** Save data via Google Apps Script, apply Conditional Formatting colors, add `COUNTIFS` percentage formulas, and generate the Google Sheets Bar Chart.
3. **Frontend (`Index.html`):** Mobile-first HTML/JS site + Chart.js graphs + ExcelJS download (also works for offline local testing).
4. **Deploy (Web App):** In Google Apps Script, use **Deploy → New deployment → Web app**, then open the generated link on mobile and tap **"Add to Home Screen"** to use it like an app.

---

## 3. How to Deploy to Google Sheets in 3 Minutes
1. Open a new sheet in [Google Sheets](https://sheets.google.com).
2. In the top menu, click **Extensions → Apps Script**.
3. Delete the existing code in `Code.gs` and paste the **`Code.gs`** code from this folder.
4. On the left, click **`+` (Add a file) → HTML**, name it **`Index`** (must be named exactly `Index`), and paste the **`Index.html`** code.
5. **Save** the project, then select **Deploy → New deployment → Web app**:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
6. Click **Deploy**, open the generated **Web App URL** on your mobile phone, and tap **Add to Home Screen**!
