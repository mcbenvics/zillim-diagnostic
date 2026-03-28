const SHEET_NAME = "Diagnostic Submissions";
const HEADERS = [
  "Submitted At",
  "Source",
  "Client Timestamp",
  "Name",
  "Phone",
  "Email",
  "Page URL",
  "Referrer",
  "Timezone",
  "Language",
  "User Agent",
  "Industry",
  "Revenue",
  "Team Size",
  "Biggest Challenge",
  "Overall Grade",
  "Overall Label",
  "Lead Capture Score",
  "Follow-up Score",
  "Sales Score",
  "Delivery Score",
  "Retention Score",
  "Visibility Score",
  "Weak Systems",
  "Strong Systems",
  "Answers JSON",
  "Scores JSON",
  "Payload JSON",
];

function doPost(e) {
  const payload = parsePayload_(e);
  const sheet = getSheet_();

  ensureHeaderRow_(sheet);

  sheet.appendRow([
    new Date(),
    payload.source || "",
    payload.timestamp || "",
    payload.contact?.name || "",
    payload.contact?.phone || "",
    payload.contact?.email || "",
    payload.clientContext?.pageUrl || "",
    payload.clientContext?.referrer || "",
    payload.clientContext?.timezone || "",
    payload.clientContext?.language || "",
    payload.clientContext?.userAgent || "",
    payload.answers?.industry || "",
    payload.answers?.revenue || "",
    payload.answers?.team_size || "",
    payload.answers?.biggest_challenge || "",
    payload.overallGrade?.grade || "",
    payload.overallGrade?.label || "",
    payload.scores?.lead_capture || "",
    payload.scores?.followup || "",
    payload.scores?.sales || "",
    payload.scores?.delivery || "",
    payload.scores?.retention || "",
    payload.scores?.visibility || "",
    listSystemNames_(payload.weakSystems),
    listSystemNames_(payload.strongSystems),
    JSON.stringify(payload.answers || {}),
    JSON.stringify(payload.scores || {}),
    JSON.stringify(payload),
  ]);

  return jsonResponse_({
    ok: true,
    sheet: SHEET_NAME,
    row: sheet.getLastRow(),
  });
}

function doGet() {
  return jsonResponse_({
    ok: true,
    message: "Zillim Google Sheets collector is running.",
  });
}

function parsePayload_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error("Missing POST body.");
  }

  return JSON.parse(e.postData.contents);
}

function getSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const existingSheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (existingSheet) {
    return existingSheet;
  }

  return spreadsheet.insertSheet(SHEET_NAME);
}

function ensureHeaderRow_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
}

function listSystemNames_(systems) {
  if (!Array.isArray(systems) || systems.length === 0) {
    return "";
  }

  return systems
    .map(function (system) {
      return system.name || system.key || "";
    })
    .filter(String)
    .join(", ");
}

function jsonResponse_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}
