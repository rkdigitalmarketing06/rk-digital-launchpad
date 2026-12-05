// Pure enquiry logic: validation, normalisation, spam scoring, categorisation, priority, attribution.
// No I/O here so it is easy to unit test.

export const SERVICES = [
  "Website Development",
  "SEO",
  "Social Media Management",
  "Creative Designing",
  "Meta Ads",
  "Ecommerce Development",
  "Complete Digital Marketing",
] as const;

export const BUDGETS = [
  "Under $500 / month",
  "$500 – $1,000 / month",
  "$1,000 – $2,500 / month",
  "$2,500 – $5,000 / month",
  "$5,000+ / month",
  "One-time project",
  "Not sure yet",
] as const;

export const CONTACT_METHODS = ["Email", "WhatsApp", "Phone call", "Video call (Zoom / Google Meet)"] as const;

const COUNTRY_MAP: Record<string, string> = {
  "united states": "US", usa: "US", us: "US", america: "US",
  "united kingdom": "GB", uk: "GB", "great britain": "GB", england: "GB", scotland: "GB", wales: "GB",
  australia: "AU", au: "AU",
  "united arab emirates": "AE", uae: "AE", dubai: "AE", "abu dhabi": "AE",
  canada: "CA", ca: "CA",
  india: "IN", in: "IN",
};
export const TARGET_COUNTRIES = ["US", "GB", "AU", "AE", "CA"];

export const STATUSES = ["new", "qualified", "contacted", "consultation", "proposal", "converted", "lost"] as const;
export type Status = (typeof STATUSES)[number];

const FREE_MAIL = new Set([
  "gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "live.com", "aol.com", "icloud.com", "proton.me",
  "protonmail.com", "gmx.com", "mail.com", "yandex.com", "zoho.com", "yahoo.co.uk", "hotmail.co.uk", "msn.com",
]);
const DISPOSABLE = new Set(["mailinator.com", "10minutemail.com", "guerrillamail.com", "tempmail.com", "yopmail.com", "trashmail.com", "sharklasers.com"]);

export type Touch = Record<string, string | undefined> | null | undefined;

export type RawEnquiry = {
  full_name?: unknown; email?: unknown; company?: unknown; country?: unknown; website?: unknown; industry?: unknown;
  service?: unknown; budget?: unknown; description?: unknown; contact_method?: unknown; phone?: unknown;
  consent?: unknown; marketing_consent?: unknown; company_fax?: unknown; elapsed_ms?: unknown;
  form_name?: unknown; page_url?: unknown; first_touch?: Touch; last_touch?: Touch; turnstile_token?: unknown;
};

export type CleanEnquiry = {
  full_name: string; email: string; company: string; country: string; country_code: string | null; website: string | null;
  industry: string | null; service: string; budget: string; description: string; contact_method: string; phone: string | null;
  consent: boolean; marketing_consent: boolean; form_name: string | null; page_url: string | null;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "");

export function countryCode(country: string): string | null {
  return COUNTRY_MAP[country.trim().toLowerCase()] ?? null;
}

export function normaliseUrl(u: string): string | null {
  if (!u) return null;
  const withProto = /^https?:\/\//i.test(u) ? u : `https://${u}`;
  try {
    const url = new URL(withProto);
    if (!/^[\w.-]+\.[a-z]{2,}$/i.test(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function validateEnquiry(raw: RawEnquiry): { ok: true; data: CleanEnquiry } | { ok: false; errors: Record<string, string> } {
  const e: Record<string, string> = {};
  const full_name = str(raw.full_name, 120);
  const email = str(raw.email, 200).toLowerCase();
  const company = str(raw.company, 160);
  const country = str(raw.country, 80);
  const websiteRaw = str(raw.website, 300);
  const industry = str(raw.industry, 120);
  const service = str(raw.service, 60);
  const budget = str(raw.budget, 60);
  const description = str(raw.description, 5000);
  const contact_method = str(raw.contact_method, 60);
  const phone = str(raw.phone, 30);

  if (full_name.length < 2) e.full_name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Please enter a valid business email.";
  else if (DISPOSABLE.has(email.split("@")[1])) e.email = "Please use a permanent email address.";
  if (company.length < 2) e.company = "Please enter your company name.";
  if (!country) e.country = "Please select your country.";
  const website = websiteRaw ? normaliseUrl(websiteRaw) : null;
  if (websiteRaw && !website) e.website = "Please enter a valid website address.";
  if (!(SERVICES as readonly string[]).includes(service)) e.service = "Please choose a service.";
  if (!(BUDGETS as readonly string[]).includes(budget)) e.budget = "Please choose a budget.";
  if (description.length < 20) e.description = "Please add a little more detail (at least 20 characters).";
  if (!(CONTACT_METHODS as readonly string[]).includes(contact_method)) e.contact_method = "Please choose a contact method.";
  if (phone && !/^\+?[\d\s()-]{7,20}$/.test(phone)) e.phone = "Please enter a valid phone number.";
  if (raw.consent !== true) e.consent = "Consent is required so we can reply.";

  if (Object.keys(e).length) return { ok: false, errors: e };
  return {
    ok: true,
    data: {
      full_name, email, company, country, country_code: countryCode(country), website, industry: industry || null, service, budget,
      description, contact_method, phone: phone || null, consent: true, marketing_consent: raw.marketing_consent === true,
      form_name: str(raw.form_name, 60) || null, page_url: str(raw.page_url, 300) || null,
    },
  };
}

/** Returns 0–100. >= 50 is treated as spam (stored but flagged, never emailed to customer). */
export function spamScore(raw: RawEnquiry, clean?: CleanEnquiry): { score: number; reasons: string[] } {
  let s = 0;
  const reasons: string[] = [];
  if (str(raw.company_fax, 200)) { s += 100; reasons.push("honeypot"); }
  const elapsed = typeof raw.elapsed_ms === "number" ? raw.elapsed_ms : -1;
  if (elapsed >= 0 && elapsed < 3000) { s += 40; reasons.push("too_fast"); }
  const text = `${str(raw.description, 5000)} ${str(raw.company, 160)} ${str(raw.full_name, 120)}`.toLowerCase();
  const links = (text.match(/https?:\/\//g) || []).length;
  if (links >= 3) { s += 30; reasons.push("many_links"); }
  if (/\b(viagra|casino|crypto ?invest|forex signals|loan offer|backlinks? package|seo package for \$|bitcoin)\b/.test(text)) { s += 40; reasons.push("spam_terms"); }
  if (/[Ѐ-ӿ]{10,}/.test(text)) { s += 20; reasons.push("cyrillic_block"); }
  if (clean && clean.full_name.toLowerCase() === clean.company.toLowerCase() && clean.full_name.split(" ").length === 1) { s += 10; reasons.push("name_eq_company"); }
  if (/(.)\1{7,}/.test(text)) { s += 15; reasons.push("repeated_chars"); }
  return { score: Math.min(100, s), reasons };
}

const CATEGORY: Record<string, string> = {
  "Website Development": "website",
  SEO: "seo",
  "Social Media Management": "social",
  "Creative Designing": "creative",
  "Meta Ads": "meta_ads",
  "Ecommerce Development": "ecommerce",
  "Complete Digital Marketing": "full",
};
export const categoriseService = (service: string) => CATEGORY[service] ?? "other";

/** Lead priority 0–100 → hot (>=60) / warm (>=35) / cold. Transparent, rule-based, editable. */
export function leadPriority(d: CleanEnquiry): { score: number; priority: "hot" | "warm" | "cold"; factors: string[] } {
  let s = 0;
  const f: string[] = [];
  const budgetPts: Record<string, number> = {
    "Under $500 / month": 5, "$500 – $1,000 / month": 15, "$1,000 – $2,500 / month": 25, "$2,500 – $5,000 / month": 32,
    "$5,000+ / month": 35, "One-time project": 15, "Not sure yet": 5,
  };
  s += budgetPts[d.budget] ?? 0; f.push(`budget:${budgetPts[d.budget] ?? 0}`);
  if (d.country_code && TARGET_COUNTRIES.includes(d.country_code)) { s += 20; f.push("target_country:20"); }
  if (d.service === "Complete Digital Marketing") { s += 12; f.push("full_service:12"); }
  else if (["Ecommerce Development", "Website Development", "Meta Ads"].includes(d.service)) { s += 8; f.push("project_service:8"); }
  else { s += 5; f.push("service:5"); }
  const domain = d.email.split("@")[1];
  if (!FREE_MAIL.has(domain)) { s += 10; f.push("business_email:10"); }
  if (d.website) { s += 8; f.push("has_website:8"); }
  if (d.description.length >= 150) { s += 10; f.push("detailed_brief:10"); }
  else if (d.description.length >= 60) { s += 5; f.push("brief:5"); }
  if (d.phone) { s += 5; f.push("phone:5"); }
  const score = Math.min(100, s);
  return { score, priority: score >= 60 ? "hot" : score >= 35 ? "warm" : "cold", factors: f };
}

/** Derive a marketing channel from last-touch (then first-touch) attribution. */
export function deriveSource(last: Touch, first: Touch): string {
  const t = (last && Object.keys(last).length ? last : first) || {};
  const src = (t.utm_source || "").toLowerCase();
  const med = (t.utm_medium || "").toLowerCase();
  const ref = (t.referrer || "").toLowerCase();
  if (t.gclid || (src === "google" && /cpc|ppc|paid/.test(med))) return "google_ads";
  if (t.fbclid && /paid|cpc|ads?/.test(med)) return "meta_ads";
  if (/(facebook|instagram|meta|fb|ig)/.test(src) && /paid|cpc|ads?/.test(med)) return "meta_ads";
  if (/cpc|ppc|paid|display/.test(med)) return "paid_other";
  if (med === "email" || src === "newsletter") return "email";
  if (med === "referral" || src === "partner") return "referral";
  if (/(linkedin|youtube|facebook|instagram|twitter|x\.com|t\.co|pinterest|tiktok)/.test(src + ref)) return "social";
  if (/(google\.|bing\.|duckduckgo\.|yahoo\.|ecosia\.|baidu\.)/.test(ref) || med === "organic") return "organic_search";
  if (/(clutch|goodfirms|designrush|sortlist|bark)/.test(src + ref)) return "directory";
  if (ref) return "referral";
  if (src) return "other";
  return "direct";
}

/** Enquiry ID like RK-20261205-7KQ3 (Crockford base32, no ambiguous chars). */
export function enquiryId(now: Date, rand: Uint8Array = crypto.getRandomValues(new Uint8Array(4))): string {
  const alphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const ymd = now.toISOString().slice(0, 10).replace(/-/g, "");
  let r = "";
  for (let i = 0; i < 4; i++) r += alphabet[rand[i] % 32];
  return `RK-${ymd}-${r}`;
}
