import { describe, expect, it } from "vitest";
import { categoriseService, deriveSource, enquiryId, leadPriority, normaliseUrl, spamScore, validateEnquiry } from "../src/lib/enquiry";

export const good = {
  full_name: "Jane Doe", email: "jane@acme-dental.com", company: "Acme Dental", country: "United States",
  website: "acme-dental.com", industry: "Dental", service: "Website Development", budget: "$1,000 – $2,500 / month",
  description: "We need a new website with online booking for our two clinics in Austin.", contact_method: "Email",
  phone: "+1 512 555 0100", consent: true, marketing_consent: false, elapsed_ms: 25000,
};

describe("validateEnquiry", () => {
  it("accepts a complete enquiry and normalises fields", () => {
    const r = validateEnquiry(good);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.country_code).toBe("US");
      expect(r.data.website).toBe("https://acme-dental.com/");
      expect(r.data.email).toBe("jane@acme-dental.com");
    }
  });
  it("rejects missing and invalid fields with messages", () => {
    const r = validateEnquiry({ ...good, email: "nope", service: "Hacking", consent: false, description: "short", website: "not a url" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["consent", "description", "email", "service", "website"]);
  });
  it("rejects disposable email domains", () => {
    const r = validateEnquiry({ ...good, email: "x@mailinator.com" });
    expect(r.ok).toBe(false);
  });
  it("strips control characters and truncates", () => {
    const r = validateEnquiry({ ...good, full_name: "Jane\u0000 Doe" + "x".repeat(500) });
    expect(r.ok && r.data.full_name.length).toBe(120);
  });
});

describe("spamScore", () => {
  it("flags honeypot", () => expect(spamScore({ ...good, company_fax: "123" }).score).toBeGreaterThanOrEqual(50));
  it("flags fast submissions with links and spam terms", () => {
    const s = spamScore({ ...good, elapsed_ms: 800, description: "cheap backlinks package http://a http://b http://c" });
    expect(s.score).toBeGreaterThanOrEqual(50);
    expect(s.reasons).toContain("too_fast");
  });
  it("passes a normal enquiry", () => expect(spamScore(good).score).toBeLessThan(50));
});

describe("leadPriority", () => {
  it("rates a strong international lead as hot", () => {
    const r = validateEnquiry({ ...good, description: good.description.repeat(3) });
    if (!r.ok) throw new Error("invalid");
    expect(leadPriority(r.data).priority).toBe("hot");
  });
  it("rates a low-signal lead as cold", () => {
    const r = validateEnquiry({ ...good, email: "a@gmail.com", country: "Other", budget: "Not sure yet", service: "SEO", website: "", phone: "", description: "Need some SEO help please thanks" });
    if (!r.ok) throw new Error("invalid");
    expect(leadPriority(r.data).priority).toBe("cold");
  });
});

describe("deriveSource", () => {
  it("detects Google Ads via gclid", () => expect(deriveSource({ gclid: "x" }, null)).toBe("google_ads"));
  it("detects Meta Ads via utm", () => expect(deriveSource({ utm_source: "facebook", utm_medium: "paid_social" }, null)).toBe("meta_ads"));
  it("detects organic search via referrer", () => expect(deriveSource({ referrer: "https://www.google.com/" }, null)).toBe("organic_search"));
  it("detects LinkedIn as social", () => expect(deriveSource({ utm_source: "linkedin", utm_medium: "social" }, null)).toBe("social"));
  it("detects directories", () => expect(deriveSource({ referrer: "https://clutch.co/profile/x" }, null)).toBe("directory"));
  it("falls back to first touch then direct", () => {
    expect(deriveSource(null, { utm_source: "newsletter" })).toBe("email");
    expect(deriveSource(null, null)).toBe("direct");
  });
});

describe("helpers", () => {
  it("generates readable enquiry IDs", () => {
    expect(enquiryId(new Date("2026-12-05T10:00:00Z"), new Uint8Array([0, 1, 31, 32]))).toBe("RK-20261205-01Z0");
    expect(enquiryId(new Date())).toMatch(/^RK-\d{8}-[0-9A-Z]{4}$/);
  });
  it("categorises services", () => {
    expect(categoriseService("Meta Ads")).toBe("meta_ads");
    expect(categoriseService("Complete Digital Marketing")).toBe("full");
  });
  it("normalises URLs", () => {
    expect(normaliseUrl("example.co.uk/page")).toBe("https://example.co.uk/page");
    expect(normaliseUrl("javascript:alert(1)")).toBeNull();
  });
});
