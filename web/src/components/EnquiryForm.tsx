"use client";

import { useEffect, useRef, useState } from "react";
import { BUDGET_OPTIONS, CONTACT_METHODS, COUNTRY_OPTIONS, SERVICE_OPTIONS, SITE } from "@/lib/site";
import { readTouches, recordTouch } from "@/lib/attribution";
import { trackLead } from "@/lib/tracking";

type Props = { defaultService?: string; defaultCountry?: string; title?: string; formName?: string };
type Status = "idle" | "sending" | "done" | "error";

const REQUIRED = ["full_name", "email", "company", "country", "service", "budget", "description", "contact_method"] as const;

export default function EnquiryForm({ defaultService, defaultCountry, title = "Request a free consultation", formName = "enquiry" }: Props) {
  const startedAt = useRef<number>(Date.now());
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [enquiryId, setEnquiryId] = useState<string>("");
  const [fallback, setFallback] = useState<string>("");

  useEffect(() => {
    recordTouch();
    startedAt.current = Date.now();
  }, []);

  function validate(d: Record<string, string>) {
    const e: Record<string, string> = {};
    for (const k of REQUIRED) if (!d[k]?.trim()) e[k] = "This field is required.";
    if (d.full_name && d.full_name.trim().length < 2) e.full_name = "Please enter your full name.";
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Please enter a valid business email.";
    if (d.website && !/^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(d.website.trim())) e.website = "Please enter a valid website address.";
    if (d.description && d.description.trim().length < 20) e.description = "Please add a little more detail (at least 20 characters).";
    if (!d.consent) e.consent = "Please agree so we can reply to your enquiry.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const d = Object.fromEntries(Array.from(fd.entries()).map(([k, v]) => [k, String(v)]));
    const e = validate(d);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = ev.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("sending");
    const { first, last } = readTouches();
    const payload = {
      ...d,
      consent: d.consent === "on",
      marketing_consent: d.marketing_consent === "on",
      form_name: formName,
      page_url: location.pathname,
      elapsed_ms: Date.now() - startedAt.current,
      first_touch: first,
      last_touch: last,
    };
    try {
      if (!SITE.apiBase) throw new Error("API not configured");
      const res = await fetch(`${SITE.apiBase}/api/enquiries`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string; errors?: Record<string, string> };
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        throw new Error("Submission failed");
      }
      setEnquiryId(json.id || "");
      setStatus("done");
      trackLead({ service: d.service, country: d.country });
      ev.currentTarget?.reset?.();
    } catch {
      // Never lose an enquiry: give the visitor a pre-filled email as a fallback.
      const body = Object.entries(d)
        .filter(([k]) => !["company_fax", "consent", "marketing_consent"].includes(k))
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      setFallback(`mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry – " + (d.company || d.full_name))}&body=${encodeURIComponent(body)}`);
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="card bg-white text-center" role="status" aria-live="polite">
        <h3 className="text-xl font-bold">Thank you, we have your enquiry</h3>
        {enquiryId && <p className="mt-2 text-sm">Your reference: <strong className="text-primary">{enquiryId}</strong></p>}
        <p className="mt-3 text-sm leading-6">We usually reply within one business day (India Standard Time). If it is urgent, message us on WhatsApp.</p>
        <a href={SITE.whatsapp} className="btn-primary mt-5" rel="noopener" target="_blank">WhatsApp {SITE.phone}</a>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <p id={`${formName}-${k}-err`} className="mt-1 text-xs text-destructive">{errors[k]}</p>;
  const aria = (k: string) => ({ "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `${formName}-${k}-err` : undefined });
  const id = (k: string) => `${formName}-${k}`;
  const label = "mb-1 block text-xs font-semibold text-heading";

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-4 bg-white shadow-lg" aria-labelledby={`${formName}-title`}>
      <h3 id={`${formName}-title`} className="text-xl font-bold">{title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={label} htmlFor={id("full_name")}>Full name *</label><input className="field" id={id("full_name")} name="full_name" autoComplete="name" {...aria("full_name")} />{err("full_name")}</div>
        <div><label className={label} htmlFor={id("email")}>Business email *</label><input className="field" id={id("email")} name="email" type="email" autoComplete="email" {...aria("email")} />{err("email")}</div>
        <div><label className={label} htmlFor={id("company")}>Company name *</label><input className="field" id={id("company")} name="company" autoComplete="organization" {...aria("company")} />{err("company")}</div>
        <div>
          <label className={label} htmlFor={id("country")}>Country *</label>
          <select className="field" id={id("country")} name="country" defaultValue={defaultCountry || ""} {...aria("country")}>
            <option value="" disabled>Select country</option>
            {COUNTRY_OPTIONS.map((c) => <option key={c}>{c}</option>)}
          </select>{err("country")}
        </div>
        <div><label className={label} htmlFor={id("website")}>Website URL</label><input className="field" id={id("website")} name="website" inputMode="url" placeholder="https://" {...aria("website")} />{err("website")}</div>
        <div><label className={label} htmlFor={id("industry")}>Industry</label><input className="field" id={id("industry")} name="industry" placeholder="e.g. Dental clinic, SaaS, Retail" /></div>
        <div>
          <label className={label} htmlFor={id("service")}>Service required *</label>
          <select className="field" id={id("service")} name="service" defaultValue={defaultService || ""} {...aria("service")}>
            <option value="" disabled>Select a service</option>
            {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
          </select>{err("service")}
        </div>
        <div>
          <label className={label} htmlFor={id("budget")}>Monthly budget (USD) *</label>
          <select className="field" id={id("budget")} name="budget" defaultValue="" {...aria("budget")}>
            <option value="" disabled>Select budget</option>
            {BUDGET_OPTIONS.map((s) => <option key={s}>{s}</option>)}
          </select>{err("budget")}
        </div>
      </div>
      <div><label className={label} htmlFor={id("description")}>Project description *</label><textarea className="field min-h-[110px]" id={id("description")} name="description" placeholder="What do you want to achieve? Any deadlines?" {...aria("description")} />{err("description")}</div>
      <div>
        <label className={label} htmlFor={id("contact_method")}>Preferred contact method *</label>
        <select className="field" id={id("contact_method")} name="contact_method" defaultValue="Email" {...aria("contact_method")}>
          {CONTACT_METHODS.map((s) => <option key={s}>{s}</option>)}
        </select>{err("contact_method")}
      </div>
      <div><label className={label} htmlFor={id("phone")}>Phone / WhatsApp (optional, with country code)</label><input className="field" id={id("phone")} name="phone" autoComplete="tel" /></div>
      {/* Honeypot: hidden from people, often filled by bots */}
      <div className="hidden" aria-hidden="true"><label>Fax<input name="company_fax" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="flex items-start gap-2 text-xs leading-5">
        <input type="checkbox" name="consent" className="mt-0.5" {...aria("consent")} />
        <span>I agree that RK Digital Marketing may store these details and contact me about this enquiry, as described in the <a className="text-primary underline" href="/privacy-policy">Privacy Policy</a>. *</span>
      </label>
      {err("consent")}
      <label className="flex items-start gap-2 text-xs leading-5">
        <input type="checkbox" name="marketing_consent" className="mt-0.5" />
        <span>Send me occasional marketing tips by email (optional, unsubscribe any time).</span>
      </label>
      <button type="submit" className="btn-primary w-full" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "error" && (
        <div role="alert" className="rounded-xl bg-destructive/10 p-4 text-sm text-heading">
          We could not submit the form right now. Please{" "}
          <a className="font-semibold text-primary underline" href={fallback}>send it by email</a> (your answers are pre-filled) or message us on{" "}
          <a className="font-semibold text-primary underline" href={SITE.whatsapp} target="_blank" rel="noopener">WhatsApp</a>.
        </div>
      )}
      <p className="text-center text-xs text-body-muted">No spam. We reply within one business day (IST).</p>
    </form>
  );
}
