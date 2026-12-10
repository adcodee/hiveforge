// Cookie consent, shared by the banner, the analytics loader and the footer's
// "Cookie settings" link. Analytics may load ONLY when this says "accepted".
export const CONSENT_KEY = "hf_cookie_consent";
export const CONSENT_EVENT = "hiveforge:consent-changed";
export const OPEN_SETTINGS_EVENT = "hiveforge:cookie-settings";

export type Consent = "accepted" | "declined" | null;

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: "accepted" | "declined"): void {
  const previous = readConsent();
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked: treat as not consented, which is the safe default.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
  // Withdrawing consent after analytics already loaded in this page: reload so
  // the GA script is gone, and clear the cookies it set.
  if (previous === "accepted" && value === "declined") {
    for (const c of document.cookie.split(";")) {
      const name = c.split("=")[0].trim();
      if (name === "_ga" || name.startsWith("_ga_") || name === "_gid") {
        const host = location.hostname.replace(/^www\./, "");
        for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
        }
      }
    }
    location.reload();
  }
}
