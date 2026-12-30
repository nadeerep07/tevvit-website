const STORAGE_KEY = "tevvit_demo_guide_seen_v1";

/** The guide opens by itself on the first visit only. After that the visitor opens it. */
export function hasSeenDemoGuide(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    // Without storage we cannot remember, so do not risk opening it every time.
    return true;
  }
}

export function rememberDemoGuideSeen() {
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing modes.
  }
}
