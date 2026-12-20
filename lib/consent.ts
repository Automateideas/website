export const CONSENT_STORAGE_KEY = "ai-consent";
export const COOKIE_SETTINGS_EVENT = "ai:cookie-settings";

/** The visitor's answer. Each purpose is asked and stored on its own. */
export interface Consent {
  analytics: boolean;
  marketing: boolean;
}

const CHANGE_EVENT = "ai:consent-change";

export function onConsentChange(listener: () => void) {
  window.addEventListener(CHANGE_EVENT, listener);
  return () => window.removeEventListener(CHANGE_EVENT, listener);
}

/** The stored text, as it is. */
export function readConsent(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    // Older visits stored one word for both purposes. "denied" is clear.
    // "granted" may have meant only one of the two, so we ask again.
    if (raw === "denied") return { analytics: false, marketing: false };
    const saved = JSON.parse(raw ?? "null");
    if (typeof saved?.analytics === "boolean" && typeof saved?.marketing === "boolean")
      return { analytics: saved.analytics, marketing: saved.marketing };
  } catch {
    /* storage unavailable or unreadable: treat as no answer */
  }
  return null;
}

export function applyConsentMode({ analytics, marketing }: Consent): void {
  const state = (on: boolean) => (on ? "granted" : "denied");
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };
  const update = {
    ad_storage: state(marketing),
    ad_user_data: state(marketing),
    ad_personalization: state(marketing),
    personalization_storage: state(marketing),
    analytics_storage: state(analytics),
    functionality_storage: state(analytics),
    security_storage: "granted",
  };
  if (typeof w.gtag === "function") {
    w.gtag("consent", "update", update);
  } else if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: "consent_update", ...update });
  }
}

/** Measuring cookies that Google and Meta tags leave behind. */
function clearMeasuringCookies() {
  const host = window.location.hostname;
  for (const part of document.cookie.split("; ")) {
    const name = part.split("=")[0];
    if (!/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(name)) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host.replace(/^www\./, "")}`])
      document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

export function saveConsent(consent: Consent): void {
  const before = getConsent();
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  } catch {
    /* ignore storage errors */
  }
  applyConsentMode(consent);
  // A tag that is already running cannot be unloaded, so taking back a yes
  // clears its cookies and reloads the page without it.
  if ((before?.analytics && !consent.analytics) || (before?.marketing && !consent.marketing)) {
    clearMeasuringCookies();
    window.location.reload();
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function openCookieSettings(): void {
  window.dispatchEvent(new CustomEvent(COOKIE_SETTINGS_EVENT));
}
