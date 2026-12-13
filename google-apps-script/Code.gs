/**
 * AI Vibe Code — Automatic Google Sheets Data Collector (Google Apps Script)
 * Target Google Sheet ID: 1A3gxsFRBJW8v_v6evwhoORvFKnV2O3AJY3bP_ahHd8k
 *
 * Deploy steps:
 * 1. Open https://docs.google.com/spreadsheets/d/1A3gxsFRBJW8v_v6evwhoORvFKnV2O3AJY3bP_ahHd8k/edit
 * 2. Extensions -> Apps Script -> paste this file into Code.gs (รหัส.gs) and Save
 * 3. Click Run (setupSheets is at the top so it runs cleanly) -> Authorize permissions
 * 4. Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone
 * 5. Copy the Web app URL (https://script.google.com/macros/s/.../exec) into the website
 */

const SHEET_ID = '1A3gxsFRBJW8v_v6evwhoORvFKnV2O3AJY3bP_ahHd8k';

const SCHEMAS = {
  Registrations: [
    'Timestamp',
    'RecordID',
    'FullName',
    'Email',
    'ExperienceLevel',
    'InterestTopic',
    'GoalMessage',
    'Language',
    'Theme',
    'Template',
    'SourcePage'
  ],
  ChatbotLogs: [
    'Timestamp',
    'RecordID',
    'Language',
    'Question',
    'MatchedTopic',
    'Answered',
    'Template'
  ],
  ActivityLogs: [
    'Timestamp',
    'RecordID',
    'EventType',
    'EventDetail',
    'Language',
    'Theme',
    'Template',
    'FontSize'
  ],
  QuizResults: [
    'Timestamp',
    'RecordID',
    'FullName',
    'StudentId',
    'Email',
    'ExperienceLevel',
    'Score',
    'TotalQuestions',
    'Percentage',
    'Passed',
    'ItemBreakdown',
    'Language',
    'Template'
  ]
};

// Keep setupSheets() as the FIRST function so clicking "Run" in Apps Script works immediately.
function setupSheets() {
  const ss = getSpreadsheet();
  Object.keys(SCHEMAS).forEach(function (name) {
    getOrCreateSheet(ss, name);
  });
  return { ok: true, sheetId: ss.getId(), tabs: Object.keys(SCHEMAS) };
}

function getSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SHEET_ID);
}

function getOrCreateSheet(ss, sheetName) {
  const targetSs = ss || getSpreadsheet();
  const targetName = sheetName || 'Registrations';
  let sheet = targetSs.getSheetByName(targetName);
  const headers = SCHEMAS[targetName];
  if (!sheet) {
    sheet = targetSs.insertSheet(targetName);
  }
  if (sheet.getLastRow() === 0 && headers) {
    sheet.appendRow(headers);
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#1E293B');
    headerRange.setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function isDuplicateRecordId(sheet, recordId) {
  if (!recordId || sheet.getLastRow() <= 1) return false;
  const colValues = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues();
  for (let i = 0; i < colValues.length; i++) {
    if (String(colValues[i][0]) === String(recordId)) {
      return true;
    }
  }
  return false;
}

function appendItemToSheet(ss, item) {
  const sheetName = SCHEMAS[item.sheet] ? item.sheet : 'ActivityLogs';
  const sheet = getOrCreateSheet(ss, sheetName);
  const headers = SCHEMAS[sheetName];
  const recordId = item.recordId || Utilities.getUuid();

  if (isDuplicateRecordId(sheet, recordId)) {
    return { skippedDuplicate: true, recordId: recordId, sheet: sheetName };
  }

  const data = item.data || {};
  const row = headers.map(function (col) {
    if (col === 'Timestamp') return item.timestamp || new Date().toISOString();
    if (col === 'RecordID') return recordId;
    const key = col.charAt(0).toLowerCase() + col.slice(1);
    return data[col] !== undefined ? data[col] : (data[key] !== undefined ? data[key] : '');
  });

  sheet.appendRow(row);
  return { appended: true, recordId: recordId, sheet: sheetName };
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  try {
    const ss = getSpreadsheet();
    return jsonResponse({
      ok: true,
      service: 'AI Vibe Code Sheet Collector',
      sheetId: ss.getId(),
      sheetName: ss.getName(),
      tabs: Object.keys(SCHEMAS)
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const body = JSON.parse(raw);
    const items = Array.isArray(body.items) ? body.items : [body];
    const ss = getSpreadsheet();

    const results = items.map(function (item) {
      return appendItemToSheet(ss, item);
    });

    return jsonResponse({
      ok: true,
      sheetId: ss.getId(),
      processed: results.length,
      results: results
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
