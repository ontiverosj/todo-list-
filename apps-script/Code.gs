/**
 * Google Apps Script Web App that receives submissions from the landing page
 * and appends one row per lead.
 *
 * Setup lives in the project README ("Sending leads to a Google Sheet").
 * In short: Extensions > Apps Script, paste this file, Deploy > New deployment
 * > Web app, Execute as "Me", Who has access "Anyone", then copy the /exec URL
 * into REACT_APP_LEADS_ENDPOINT.
 */

// Tab the rows are written to. Created automatically if it does not exist.
var SHEET_NAME = 'Leads';

function doPost(request) {
  try {
    if (!request || !request.postData || !request.postData.contents) {
      return respond({ ok: false, error: 'Empty request body.' });
    }

    var payload = JSON.parse(request.postData.contents);
    var answers = payload.answers || [];
    if (!answers.length) {
      return respond({ ok: false, error: 'No answers in payload.' });
    }

    var lock = LockService.getScriptLock();
    // Two people can submit at the same moment; without the lock they can be
    // handed the same row and one submission overwrites the other.
    lock.waitLock(20000);

    try {
      var sheet = getSheet();
      var headers = ['Submitted at', 'Submission ID'].concat(
        answers.map(function (answer) {
          return answer.question;
        })
      );

      if (sheet.getLastRow() === 0) {
        sheet.appendRow(headers);
        sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
        sheet.setFrozenRows(1);
      }

      // Retries must not create a second row for the same lead.
      if (payload.submissionId && findRowBySubmissionId(sheet, payload.submissionId)) {
        return respond({ ok: true, duplicate: true });
      }

      var row = [payload.submittedAt || new Date().toISOString(), payload.submissionId || ''].concat(
        answers.map(function (answer) {
          return answer.value;
        })
      );

      sheet.appendRow(row);
      return respond({ ok: true });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    return respond({ ok: false, error: String(error) });
  }
}

/** Lets you confirm the deployment is live by opening the /exec URL. */
function doGet() {
  return respond({ ok: true, message: 'Lead capture endpoint is running.' });
}

function getSheet() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  return spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
}

function findRowBySubmissionId(sheet, submissionId) {
  if (sheet.getLastRow() < 2) return null;
  return sheet
    .getRange(2, 2, sheet.getLastRow() - 1, 1)
    .createTextFinder(submissionId)
    .matchEntireCell(true)
    .findNext();
}

function respond(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}
