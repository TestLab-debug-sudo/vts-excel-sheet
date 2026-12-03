/**
 * VTS Manpower Planner & Leave Calendar - Google Apps Script Backend (Code.gs)
 * 100% Free Hosting & Database using Google Sheets + Apps Script Web App.
 *
 * Tabs:
 * - Personnel (1 Manager, 3 Supervisors, 6 Operators baseline)
 * - Leave_Duty_Requests (Leave & Duty Change requests with color coding)
 * - Summary_Percentage (Auto-calculated individual Leave % & Duty Changes)
 * - Daily_Chart (Daily counts + embedded Google Sheets Column Chart)
 */

const TARGET_SHEET_ID = '1ppfxepvY2hGpoZ6Gp3WD25PfUQXJ9t8eDRKKwfl_Bqs';

function getTargetSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(TARGET_SHEET_ID);
}

const SHEETS = {
  PERSONNEL: 'Personnel',
  LEAVES: 'Leave_Duty_Requests',
  SUMMARY: 'Summary_Percentage',
  CHART: 'Daily_Chart',
  AUTH: 'Admin_Auth'
};

const DEFAULT_PERSONNEL = [
  [1, 'S. Venkatesh', 'Manager', 'General', '9840112233', 'mgr.venkatesh@vts.com', 'Active'],
  [2, 'P. Muthukumar', 'Supervisor', 'Morning', '9840223344', 'sup.muthu@vts.com', 'Active'],
  [3, 'K. Rajesh', 'Supervisor', 'Evening', '9840334455', 'sup.rajesh@vts.com', 'Active'],
  [4, 'A. Selvam', 'Supervisor', 'Night', '9840445566', 'sup.selvam@vts.com', 'Active'],
  [5, 'M. Dinesh', 'Operator', 'Morning', '9840556677', 'op.dinesh@vts.com', 'Active'],
  [6, 'V. Praveen', 'Operator', 'Morning', '9840667788', 'op.praveen@vts.com', 'Active'],
  [7, 'T. Anand', 'Operator', 'Evening', '9840778899', 'op.anand@vts.com', 'Active'],
  [8, 'G. Saravanan', 'Operator', 'Evening', '9840889900', 'op.saravanan@vts.com', 'Active'],
  [9, 'S. Vijay', 'Operator', 'Night', '9840990011', 'op.vijay@vts.com', 'Active'],
  [10, 'R. Manikandan', 'Operator', 'Night', '9840101112', 'op.mani@vts.com', 'Active']
];

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  setupSpreadsheet();
  if (e && e.parameter && e.parameter.api === 'getVtsData') {
    return jsonOut(getVtsData());
  }
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('VTS Manpower Planner & Leave Calendar')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1');
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = body.action;
    const p = body.payload || {};
    if (action === 'verifyRoleLogin') return jsonOut(verifyRoleLogin(p.role, p.loginId, p.password));
    if (action === 'saveLeaveRecord') return jsonOut(saveLeaveRecord(p.record));
    if (action === 'updateLeaveStatus') return jsonOut(updateLeaveStatus(p.id, p.newStatus));
    if (action === 'savePersonnel') return jsonOut(savePersonnel(p.staff));
    if (action === 'togglePersonnelStatusSheet') return jsonOut(togglePersonnelStatusSheet(p.id, p.newStatus));
    return jsonOut({ error: 'Unknown action: ' + action });
  } catch (err) {
    return jsonOut({ error: err.message });
  }
}

function setupSpreadsheet() {
  const ss = getTargetSpreadsheet();

  // 1. Personnel Sheet
  let pSheet = ss.getSheetByName(SHEETS.PERSONNEL);
  if (!pSheet) {
    pSheet = ss.insertSheet(SHEETS.PERSONNEL);
    pSheet.appendRow(['ID', 'Name', 'Designation', 'Shift', 'Mobile', 'Email', 'Status']);
    styleHeader(pSheet, 7);
    DEFAULT_PERSONNEL.forEach(row => pSheet.appendRow(row));
  }

  // 2. Leave & Duty Change Requests Sheet
  let lSheet = ss.getSheetByName(SHEETS.LEAVES);
  if (!lSheet) {
    lSheet = ss.insertSheet(SHEETS.LEAVES);
    lSheet.appendRow([
      'ID', 'Employee ID', 'Employee Name', 'Designation',
      'Type', 'Shift Change', 'From Date', 'To Date', 'Days',
      'Reason', 'Email Sent Date', 'Status', 'Remarks'
    ]);
    styleHeader(lSheet, 13);
    applyColorRules(lSheet, 'E2:E1000');
    applyColorRules(lSheet, 'L2:L1000');
  }

  // 3. Summary Percentage Sheet
  let sSheet = ss.getSheetByName(SHEETS.SUMMARY);
  if (!sSheet) {
    sSheet = ss.insertSheet(SHEETS.SUMMARY);
    sSheet.appendRow([
      'Employee Name', 'Designation', 'Approved Leave Days',
      'Pending Leave Days', 'Duty Changes', 'Leave % (of 365d)'
    ]);
    styleHeader(sSheet, 6);
    sSheet.getRange('A2').setFormula('=Personnel!B2:B50');
    sSheet.getRange('B2').setFormula('=Personnel!C2:C50');
    for (let r = 2; r <= 50; r++) {
      sSheet.getRange(r, 3).setFormula(`=IF(A${r}="","",SUMIFS(Leave_Duty_Requests!H$2:H$1000, Leave_Duty_Requests!C$2:C$1000, A${r}, Leave_Duty_Requests!E$2:E$1000, "Leave", Leave_Duty_Requests!K$2:K$1000, "Approved"))`);
      sSheet.getRange(r, 4).setFormula(`=IF(A${r}="","",SUMIFS(Leave_Duty_Requests!H$2:H$1000, Leave_Duty_Requests!C$2:C$1000, A${r}, Leave_Duty_Requests!E$2:E$1000, "Leave", Leave_Duty_Requests!K$2:K$1000, "Applied"))`);
      sSheet.getRange(r, 5).setFormula(`=IF(A${r}="","",COUNTIFS(Leave_Duty_Requests!C$2:C$1000, A${r}, Leave_Duty_Requests!E$2:E$1000, "Duty Change"))`);
      sSheet.getRange(r, 6).setFormula(`=IF(A${r}="","",ROUND((C${r}/365)*100, 2))`);
    }
  }

  // 4. Daily Chart Sheet
  let cSheet = ss.getSheetByName(SHEETS.CHART);
  if (!cSheet) {
    cSheet = ss.insertSheet(SHEETS.CHART);
    cSheet.appendRow(['From Date', 'Approved Leave', 'Applied (Pending)', 'Duty Change']);
    styleHeader(cSheet, 4);
    cSheet.getRange('A2').setFormula('=SORT(UNIQUE(FILTER(Leave_Duty_Requests!F2:F1000, Leave_Duty_Requests!F2:F1000<>"")))');
    for (let r = 2; r <= 100; r++) {
      cSheet.getRange(r, 2).setFormula(`=IF(A${r}="","",COUNTIFS(Leave_Duty_Requests!F$2:F$1000, A${r}, Leave_Duty_Requests!K$2:K$1000, "Approved"))`);
      cSheet.getRange(r, 3).setFormula(`=IF(A${r}="","",COUNTIFS(Leave_Duty_Requests!F$2:F$1000, A${r}, Leave_Duty_Requests!K$2:K$1000, "Applied"))`);
      cSheet.getRange(r, 4).setFormula(`=IF(A${r}="","",COUNTIFS(Leave_Duty_Requests!F$2:F$1000, A${r}, Leave_Duty_Requests!E$2:E$1000, "Duty Change"))`);
    }
    const chart = cSheet.newChart()
      .setChartType(Charts.ChartType.COLUMN)
      .addRange(cSheet.getRange('A1:D31'))
      .setPosition(2, 6, 0, 0)
      .setOption('title', 'VTS Daily Leave & Duty Change Overview')
      .setOption('colors', ['#dc2626', '#f59e0b', '#2563eb'])
      .build();
    cSheet.insertChart(chart);
  }

  // 5. Admin_Auth Sheet (Free ₹0 Password Storage & Reset in Google Sheets)
  let aSheet = ss.getSheetByName(SHEETS.AUTH);
  if (!aSheet) {
    aSheet = ss.insertSheet(SHEETS.AUTH);
    aSheet.appendRow(['Role', 'Login ID', 'Password', 'Notes']);
    styleHeader(aSheet, 4);
  }
  if (aSheet.getLastRow() <= 1) {
    aSheet.appendRow(['Manager', 'manager', 'manager123', 'Full Admin - Edit password here to reset']);
    aSheet.appendRow(['Supervisor', 'supervisor', 'sup123', 'Approve Operators - Edit password here to reset']);
  }
}

function verifyRoleLogin(role, loginId, password) {
  setupSpreadsheet();
  const ss = getTargetSpreadsheet();
  const aSheet = ss.getSheetByName(SHEETS.AUTH);
  const rows = aSheet ? aSheet.getDataRange().getDisplayValues().slice(1) : [];
  const targetRole = String(role || '').trim().toLowerCase();
  const uid = String(loginId || '').trim().toLowerCase();
  const pwd = String(password || '').trim();

  let hasRoleInSheet = false;
  for (let i = 0; i < rows.length; i++) {
    const rowRole = String(rows[i][0] || '').trim().toLowerCase();
    const rowId = String(rows[i][1] || '').trim().toLowerCase();
    const rowPwd = String(rows[i][2] || '').trim();
    if (rowRole === targetRole) {
      hasRoleInSheet = true;
      if (rowId === uid && rowPwd === pwd) {
        return { ok: true };
      }
    }
  }

  // Fallback to defaults only if Admin_Auth has no entry for this role
  if (!hasRoleInSheet) {
    if (targetRole === 'manager' && uid === 'manager' && pwd === 'manager123') return { ok: true };
    if (targetRole === 'supervisor' && uid === 'supervisor' && pwd === 'sup123') return { ok: true };
  }
  return { ok: false };
}

function styleHeader(sheet, colCount) {
  sheet.getRange(1, 1, 1, colCount)
    .setFontWeight('bold')
    .setBackground('#1e3a8a')
    .setFontColor('#ffffff')
    .setHorizontalAlignment('center');
  sheet.setFrozenRows(1);
}

function applyColorRules(sheet, a1Range) {
  const range = sheet.getRange(a1Range);
  const rules = sheet.getConditionalFormatRules();
  const map = [
    { text: 'Approved', bg: '#fee2e2', fg: '#b91c1c' },
    { text: 'Applied', bg: '#fef3c7', fg: '#92400e' },
    { text: 'Leave', bg: '#fee2e2', fg: '#b91c1c' },
    { text: 'Duty Change', bg: '#dbeafe', fg: '#1e40af' },
    { text: 'Rejected', bg: '#f1f5f9', fg: '#64748b' },
    { text: 'Cancelled', bg: '#f1f5f9', fg: '#94a3b8' }
  ];
  map.forEach(item => {
    rules.push(
      SpreadsheetApp.newConditionalFormatRule()
        .whenTextEqualTo(item.text)
        .setBackground(item.bg)
        .setFontColor(item.fg)
        .setBold(true)
        .setRanges([range])
        .build()
    );
  });
  sheet.setConditionalFormatRules(rules);
}

function getVtsData() {
  setupSpreadsheet();
  const ss = getTargetSpreadsheet();
  const pRows = ss.getSheetByName(SHEETS.PERSONNEL).getDataRange().getDisplayValues().slice(1);
  const lRows = ss.getSheetByName(SHEETS.LEAVES).getDataRange().getDisplayValues().slice(1);

  const personnel = pRows.filter(r => r[0] && r[1]).map(r => ({
    id: Number(r[0]),
    name: r[1],
    designation: r[2],
    shift: r[3] || 'Morning',
    mobile: r[4],
    email: r[5],
    status: r[6] || 'Active'
  }));

  const leaves = lRows.filter(r => r[0] && r[2]).map(r => ({
    id: Number(r[0]),
    employeeId: Number(r[1]),
    employeeName: r[2],
    designation: r[3],
    type: r[4] || 'Leave',
    shiftChange: r[5] || '',
    fromDate: r[6],
    toDate: r[7],
    days: Number(r[8]) || 1,
    reason: r[9] || '',
    emailDate: r[10] || '',
    status: r[11] || 'Applied',
    remarks: r[12] || ''
  }));

  return {
    personnel,
    leaves,
    excelExportUrl: `https://docs.google.com/spreadsheets/d/${ss.getId()}/export?format=xlsx`
  };
}

function saveLeaveRecord(record) {
  setupSpreadsheet();
  const ss = getTargetSpreadsheet();
  ss.getSheetByName(SHEETS.LEAVES).appendRow([
    record.id,
    record.employeeId,
    record.employeeName,
    record.designation,
    record.type || 'Leave',
    record.shiftChange || '',
    record.fromDate,
    record.toDate,
    record.days,
    record.reason,
    record.emailDate || '',
    record.status,
    record.remarks || ''
  ]);
  return { success: true };
}

function updateLeaveStatus(id, newStatus) {
  const ss = getTargetSpreadsheet();
  const sheet = ss.getSheetByName(SHEETS.LEAVES);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (Number(data[i][0]) === Number(id)) {
      sheet.getRange(i + 1, 12).setValue(newStatus);
      return { success: true };
    }
  }
  return { success: false };
}

function savePersonnel(staff) {
  setupSpreadsheet();
  const ss = getTargetSpreadsheet();
  ss.getSheetByName(SHEETS.PERSONNEL).appendRow([
    staff.id, staff.name, staff.designation, staff.shift || 'Morning', staff.mobile || '', staff.email || '', staff.status || 'Active'
  ]);
  return { success: true };
}

function togglePersonnelStatusSheet(id, newStatus) {
  const ss = getTargetSpreadsheet();
  const sheet = ss.getSheetByName(SHEETS.PERSONNEL);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (Number(data[i][0]) === Number(id)) {
      sheet.getRange(i + 1, 7).setValue(newStatus);
      return { success: true };
    }
  }
  return { success: false };
}
