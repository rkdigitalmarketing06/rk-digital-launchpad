// First-touch + last-touch marketing attribution, stored in localStorage.
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;
export type Touch = Partial<Record<(typeof UTM_KEYS)[number], string>> & { landing_page?: string; referrer?: string; ts?: string };

export function parseTouch(search: string, pathname: string, referrer: string, now = new Date()): Touch {
  const p = new URLSearchParams(search);
  const t: Touch = {};
  for (const k of UTM_KEYS) {
    const v = p.get(k);
    if (v) t[k] = v.slice(0, 200);
  }
  t.landing_page = pathname.slice(0, 300);
  if (referrer) t.referrer = referrer.slice(0, 300);
  t.ts = now.toISOString();
  return t;
}

export function hasCampaign(t: Touch) {
  return UTM_KEYS.some((k) => !!t[k]);
}

const FIRST = "rk_first_touch";
const LAST = "rk_last_touch";

export function recordTouch() {
  if (typeof window === "undefined") return;
  try {
    const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : "";
    const t = parseTouch(location.search, location.pathname, ref);
    if (!localStorage.getItem(FIRST)) localStorage.setItem(FIRST, JSON.stringify(t));
    if (hasCampaign(t) || ref) localStorage.setItem(LAST, JSON.stringify(t));
  } catch {
    /* storage unavailable */
  }
}

export function readTouches(): { first: Touch | null; last: Touch | null } {
  try {
    return {
      first: JSON.parse(localStorage.getItem(FIRST) || "null"),
      last: JSON.parse(localStorage.getItem(LAST) || "null"),
    };
  } catch {
    return { first: null, last: null };
  }
}
