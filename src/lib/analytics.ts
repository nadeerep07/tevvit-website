const DEFAULT_GA_MEASUREMENT_ID = "G-QESREEN9WT";

const RAW_GA_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ||
  DEFAULT_GA_MEASUREMENT_ID;

export const GA_MEASUREMENT_ID = /^(G|GT)-[A-Z0-9]+$/i.test(RAW_GA_ID)
  ? RAW_GA_ID
  : "";

export const IS_ANALYTICS_ENABLED =
  Boolean(GA_MEASUREMENT_ID) && process.env.NODE_ENV === "production";

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function getGtag() {
  if (!IS_ANALYTICS_ENABLED || typeof window === "undefined") {
    return null;
  }
  if (typeof window.gtag === "function") {
    return window.gtag;
  }
  window.dataLayer = window.dataLayer || [];
  // gtag.js requires the native `arguments` object to be pushed to dataLayer.
  const queuedGtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag = queuedGtag;
  return queuedGtag;
}

export function trackPageView(path: string) {
  const gtag = getGtag();
  if (!gtag || typeof window === "undefined") {
    return;
  }
  gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

/**
 * Sends a privacy-safe GA4 custom event.
 * Never pass PII (names, emails, phone numbers, or simulated customer records).
 */
export function trackEvent(eventName: string, params?: EventParams) {
  const gtag = getGtag();
  if (!gtag) {
    return;
  }
  const cleanParams: Record<string, string | number | boolean> = {};
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        cleanParams[key] = value;
      }
    }
  }
  gtag("event", eventName, cleanParams);
}
