type LeadPayload = Record<string, string>;

/** How long a visitor waits for the Google Sheet after Web3Forms has failed. */
const SHEET_TIMEOUT_MS = 10_000;

/**
 * Sends a website lead to Web3Forms, which emails it, and to the leads Google Sheet
 * (scripts/google-sheet-leads.gs). The visitor waits only for Web3Forms. If Web3Forms fails,
 * a lead that is saved in the sheet still counts as sent. Throws if both fail.
 */
export async function deliverLead(
  payload: LeadPayload
): Promise<"web3forms" | "google_sheet"> {
  const savedInSheet = saveInSheet(payload);
  try {
    await sendToWeb3Forms(payload);
    return "web3forms";
  } catch (error) {
    const timeout = new Promise<boolean>((resolve) =>
      setTimeout(resolve, SHEET_TIMEOUT_MS, false)
    );
    if (await Promise.race([savedInSheet, timeout])) return "google_sheet";
    throw error;
  }
}

async function sendToWeb3Forms(payload: LeadPayload): Promise<void> {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  const result = (await response.json()) as {
    success?: boolean;
    message?: string;
  };
  if (!response.ok || !result.success) {
    throw new Error(result.message || "Web3Forms submission failed.");
  }
}

/** Never throws, so that a problem with the sheet cannot stop a form. */
async function saveInSheet(payload: LeadPayload): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_LEADS_SHEET_URL;
  if (!url) return false;

  // The sheet does not need the Web3Forms fields.
  const body = JSON.stringify({
    ...payload,
    access_key: undefined,
    botcheck: undefined,
  });
  try {
    const response = await fetch(url, {
      method: "POST",
      // Google Apps Script cannot answer the CORS check that browsers do for JSON requests.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body,
      // Finishes the request if the visitor leaves. Browsers allow this only up to 64 KB.
      keepalive: body.length < 20_000,
    });
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}
