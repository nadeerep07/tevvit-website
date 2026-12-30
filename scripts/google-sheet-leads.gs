/**
 * Saves every lead from tevvit.com in a Google Sheet.
 *
 * The website forms (interactive demo, personalized demo and contact) send each lead to
 * Web3Forms, which emails it, and to this script, which adds it as a row in the "Leads" tab.
 *
 * First setup
 * 1. Open the Google Sheet and click Extensions > Apps Script. Replace the code in the
 *    editor with this file and save it.
 * 2. Choose "setup" in the function list at the top and click Run. Allow the access that
 *    Google asks for. The "Leads" tab appears in the sheet.
 * 3. Click Deploy > New deployment. Next to "Select type", choose Web app. Set "Execute as"
 *    to Me and "Who has access" to Anyone. Click Deploy and copy the web app URL.
 * 4. Save the URL as NEXT_PUBLIC_LEADS_SHEET_URL in .env.local and in the hosting settings
 *    of the website, then deploy the website again.
 *
 * After a change to this code, click Deploy > Manage deployments > Edit, choose a new version
 * and click Deploy. The URL stays the same.
 *
 * In the sheet you can move the columns and add your own. Do not rename the script's columns:
 * a column that the script cannot find is added again at the end.
 */

const TAB_NAME = 'Leads';

// The web app URL is public. These limits stop a flood of fake leads from filling the sheet.
const MAX_LEADS_PER_10_MINUTES = 60;
const MAX_TEXT_LENGTH = 5000;

// The title of each column, and what a lead puts in it.
const COLUMNS = {
  'Date': () => new Date(),
  'Form': (lead) => (lead.lead_source || '').replace(/^Official Website\W+/, ''),
  'Business': (lead) => lead.business_name || lead.company,
  // The demo forms send the business name again when the visitor gives no name.
  'Name': (lead) => (lead.name === lead.business_name ? '' : lead.name),
  'Phone': (lead) => lead.phone,
  'Email': (lead) => lead.email,
  'Industry': (lead) => lead.industry,
  'Enquiry': (lead) => lead.enquiry_type,
  'Preferred date': (lead) => lead.preferred_date,
  'Preferred time': (lead) => lead.preferred_time,
  'Time zone': (lead) => lead.time_zone,
  'Message': (lead) => lead.message,
};

/** Run this once in the editor. It connects the script to this sheet and creates the tab. */
function setup() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheet.getId());
  openTab();
}

/** Opening the web app URL in a browser shows whether the script is ready. */
function doGet() {
  const isReady = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  return ContentService.createTextOutput(
    isReady ? 'The lead script is ready.' : 'Run "setup" in the script editor first.'
  );
}

/** The website sends each lead here. The answer never contains data from the sheet. */
function doPost(e) {
  const lead = readLead(e);
  if (!lead) return reply(false);

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    if (hasTooManyLeads()) return reply(false);
    addLead(lead);
    SpreadsheetApp.flush();
    return reply(true);
  } catch (error) {
    console.error(error);
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

/** Returns the lead as clean texts, or null if there is no phone number and no email. */
function readLead(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents) || {};
  } catch (error) {
    return null;
  }
  const lead = {};
  Object.keys(data).forEach((key) => {
    const text = String(data[key]).trim().slice(0, MAX_TEXT_LENGTH);
    lead[key] = text === 'Not provided' ? '' : text;
  });
  return lead.phone || lead.email ? lead : null;
}

function hasTooManyLeads() {
  const cache = CacheService.getScriptCache();
  const key = 'leads-' + Math.floor(Date.now() / 600000);
  const count = Number(cache.get(key)) + 1;
  cache.put(key, String(count), 600);
  return count > MAX_LEADS_PER_10_MINUTES;
}

/** Opens the leads tab and adds the tab or the columns if they are missing. */
function openTab() {
  // A web app has no active spreadsheet, so the script opens it with the ID from setup.
  const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  const spreadsheet = SpreadsheetApp.openById(id);
  const tab = spreadsheet.getSheetByName(TAB_NAME) || spreadsheet.insertSheet(TAB_NAME);

  const used = tab.getLastColumn();
  const titles = used ? readTitles(tab.getRange(1, 1, 1, used).getValues()) : [];
  const missing = Object.keys(COLUMNS).filter((title) => !titles.includes(title));
  if (missing.length) {
    const extra = used + missing.length - tab.getMaxColumns();
    if (extra > 0) tab.insertColumnsAfter(tab.getMaxColumns(), extra);
    tab.getRange(1, used + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
    tab.setFrozenRows(1);
  }
  return tab;
}

function readTitles(rows) {
  return rows[0].map((title) => String(title).trim());
}

function addLead(lead) {
  const tab = openTab();
  const rows = tab.getDataRange().getValues();
  const titles = readTitles(rows);
  const columns = Object.keys(COLUMNS).map((title) => titles.indexOf(title));

  // Only the script's own columns show which row is free. A checkbox column that someone
  // adds has a value in every row.
  const isFree = (row) => columns.every((column) => row[column] === '');
  let last = rows.length;
  while (last > 1 && isFree(rows[last - 1])) last -= 1;
  if (last === tab.getMaxRows()) tab.insertRowAfter(last);

  Object.values(COLUMNS).forEach((getValue, index) => {
    const value = getValue(lead);
    if (!value) return;
    const cell = tab.getRange(last + 1, columns[index] + 1);
    if (value instanceof Date) {
      cell.setValue(value).setNumberFormat('dd mmm yyyy hh:mm');
    } else {
      // The apostrophe keeps the value as plain text and is not shown in the cell. Without it,
      // "+971 …" gives an error and a visitor could run a formula in the sheet with "=…".
      cell.setValue("'" + value);
    }
  });
}

function reply(success) {
  return ContentService.createTextOutput(JSON.stringify({ success })).setMimeType(
    ContentService.MimeType.JSON
  );
}
