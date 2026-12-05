// GA4 and Meta Pixel helpers. Scripts load only when IDs are configured AND the visitor accepts cookies.
declare global {
  interface Window { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void; dataLayer?: unknown[] }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA4_ID || "";
export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
export const CONSENT_KEY = "rk_cookie_consent";

export function hasConsent() {
  try { return localStorage.getItem(CONSENT_KEY) === "granted"; } catch { return false; }
}

export function trackLead(params: { service?: string; country?: string }) {
  if (!hasConsent()) return;
  window.gtag?.("event", "generate_lead", { service: params.service, country: params.country });
  window.fbq?.("track", "Lead", { content_category: params.service });
}
