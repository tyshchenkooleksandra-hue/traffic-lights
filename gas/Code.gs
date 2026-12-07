const SHEET_NAME = 'TRAFFIC_LIGHTS';
const SPREADSHEET_ID_PROPERTY = 'DB_SPREADSHEET_ID';
const ALLOWED_SIGNALS = ['red', 'yellow', 'green'];
const ID_COLUMN = 1;
const SIGNAL_COLUMN = 2;

function doGet(e) {
  try {
    const action = e?.parameter?.action;

    if (action !== 'list') {
      return jsonError_('unknown_action', 'Unsupported action');
    }

    return jsonOk_({
      trafficLights: listTrafficLights_(),
    });
  } catch (error) {
    return jsonError_('storage_error', error.message);
  }
}

function doPost(e) {
  let command;

  try {
    command = JSON.parse(e?.postData?.contents || '{}');
  } catch (error) {
    return jsonError_('bad_request', 'Request body is not valid JSON');
  }

  if (command.action !== 'updateState') {
    return jsonError_('unknown_action', 'Unsupported action');
  }

  if (!command.id) {
    return jsonError_('invalid_id', 'Traffic light id is required');
  }

  if (!ALLOWED_SIGNALS.includes(command.currentSignal)) {
    return jsonError_('invalid_signal', 'Unsupported traffic-light signal');
  }

  try {
    const updatedRecord = updateTrafficLightState_(String(command.id), command.currentSignal);

    if (!updatedRecord) {
      return jsonError_('not_found', 'Traffic light not found');
    }

    return jsonOk_({
      trafficLight: updatedRecord,
    });
  } catch (error) {
    return jsonError_('storage_error', error.message);
  }
}

function getTrafficLightsSheet_() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty(SPREADSHEET_ID_PROPERTY);

  if (!spreadsheetId) {
    throw new Error(`Script property ${SPREADSHEET_ID_PROPERTY} is not set`);
  }

  const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(SHEET_NAME);

  if (!sheet) {
    throw new Error(`Sheet ${SHEET_NAME} not found`);
  }

  return sheet;
}

function toTrafficLight_(row) {
  return {
    id: String(row[ID_COLUMN - 1]),
    currentSignal: String(row[SIGNAL_COLUMN - 1]),
  };
}

function listTrafficLights_() {
  const [, ...rows] = getTrafficLightsSheet_().getDataRange().getValues();

  return rows.filter((row) => row[ID_COLUMN - 1] !== '').map(toTrafficLight_);
}

function updateTrafficLightState_(id, currentSignal) {
  const sheet = getTrafficLightsSheet_();
  const rows = sheet.getDataRange().getValues();
  const rowIndex = rows.findIndex((row, index) => index > 0 && String(row[ID_COLUMN - 1]) === id);

  if (rowIndex === -1) {
    return null;
  }

  const rowNumber = rowIndex + 1;
  sheet.getRange(rowNumber, SIGNAL_COLUMN).setValue(currentSignal);
  SpreadsheetApp.flush();

  const savedRow = sheet.getRange(rowNumber, 1, 1, SIGNAL_COLUMN).getValues()[0];
  return toTrafficLight_(savedRow);
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function jsonOk_(data) {
  return json_({
    ok: true,
    data,
    error: null,
  });
}

function jsonError_(code, message) {
  return json_({
    ok: false,
    data: null,
    error: { code, message },
  });
}
