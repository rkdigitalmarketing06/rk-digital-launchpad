// Email templates + queue processor (Resend REST API via fetch; no SDK dependency).
import { type Env, audit, logError, nowIso } from "./core";

const BRAND = { primary: "#763adf", accent: "#ff6600", heading: "#18182f", body: "#454545", card: "#f8f7fc" };

export type TemplateName =
  | "enquiry_ack"
  | "admin_notification"
  | "consultation_confirmation"
  | "follow_up_reminder"
  | "proposal_follow_up"
  | "client_onboarding"
  | "payment_reminder"
  | "monthly_report";

/** Templates that must be approved by an admin before sending (financial, agreements, client-facing reports). */
export const REQUIRES_APPROVAL: TemplateName[] = ["proposal_follow_up", "client_onboarding", "payment_reminder", "monthly_report"];

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(siteUrl: string, title: string, inner: string, footerNote = "") {
  return `<!doctype html><html><body style="margin:0;background:${BRAND.card};font-family:Inter,Arial,sans-serif;color:${BRAND.body}">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:16px;overflow:hidden">
<tr><td style="background:linear-gradient(135deg,${BRAND.primary},${BRAND.accent});padding:20px 28px">
<img src="${esc(siteUrl)}/logo.jpeg" alt="RK Digital Marketing" height="48" style="background:#fff;border-radius:8px;padding:4px"></td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 16px;font-family:Poppins,Arial,sans-serif;font-size:22px;color:${BRAND.heading}">${esc(title)}</h1>${inner}</td></tr>
<tr><td style="padding:18px 28px;background:${BRAND.card};font-size:12px;color:#666">RK Digital Marketing · Tamil Nadu, India · Serving clients worldwide remotely<br>${footerNote}</td></tr>
</table></td></tr></table></body></html>`;
}

const p = (t: string) => `<p style="margin:0 0 14px;line-height:1.6">${t}</p>`;
const btn = (href: string, label: string) =>
  `<p style="margin:20px 0"><a href="${esc(href)}" style="background:${BRAND.primary};color:#fff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:600">${esc(label)}</a></p>`;
const rows = (o: Record<string, unknown>) =>
  `<table cellpadding="6" style="border-collapse:collapse;font-size:14px;width:100%">${Object.entries(o)
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k, v]) => `<tr><td style="color:#888;width:38%;border-bottom:1px solid #eee">${esc(k)}</td><td style="border-bottom:1px solid #eee;color:${BRAND.heading}">${esc(v)}</td></tr>`)
    .join("")}</table>`;

type P = Record<string, any>;

export function renderTemplate(name: TemplateName, d: P, siteUrl: string): { subject: string; html: string; text: string } {
  const first = esc(String(d.full_name || d.contact_name || "").split(" ")[0] || "there");
  switch (name) {
    case "enquiry_ack":
      return {
        subject: `We received your enquiry (${d.id})`,
        html: layout(siteUrl, "Thank you for contacting us",
          p(`Hi ${first},`) + p(`Thanks for your enquiry about <strong>${esc(d.service)}</strong>. Your reference is <strong>${esc(d.id)}</strong>.`) +
          p("We usually reply within one business day (India Standard Time) to arrange a free consultation at a time that suits your time zone.") +
          btn(`${siteUrl}/blog`, "Read our guides while you wait") + p("Kind regards,<br>RK Digital Marketing"),
          "You are receiving this because you submitted an enquiry on our website."),
        text: `Hi ${first}, thanks for your enquiry (${d.id}). We usually reply within one business day (IST). — RK Digital Marketing`,
      };
    case "admin_notification":
      return {
        subject: `[${String(d.priority || "").toUpperCase()}] New enquiry ${d.id}: ${d.service} – ${d.country}`,
        html: layout(siteUrl, `New ${esc(d.priority)} enquiry`,
          rows({ ID: d.id, Name: d.full_name, Email: d.email, Phone: d.phone, Company: d.company, Country: d.country, "IP country": d.ip_country, Website: d.website, Industry: d.industry, Service: d.service, Budget: d.budget, "Contact via": d.contact_method, Source: d.source, Campaign: d.utm_campaign, "Landing page": d.landing_page, Priority: `${d.priority} (${d.priority_score})` }) +
          `<h3 style="font-size:15px;margin:18px 0 6px">Project description</h3>` + p(esc(d.description).replace(/\n/g, "<br>")) +
          btn(`${siteUrl}/admin/#lead=${encodeURIComponent(d.id)}`, "Open in CRM")),
        text: `New enquiry ${d.id} from ${d.full_name} (${d.email}) – ${d.service}, ${d.country}, ${d.budget}. Priority ${d.priority}.`,
      };
    case "consultation_confirmation":
      return {
        subject: `Your consultation with RK Digital Marketing`,
        html: layout(siteUrl, "Consultation confirmed",
          p(`Hi ${first},`) + p(`Your free consultation is booked for <strong>${esc(d.when)}</strong>${d.timezone ? ` (${esc(d.timezone)})` : ""}.`) +
          (d.link ? btn(d.link, "Join the call") : "") + p("To make the most of the call, have your website address and any analytics or ad account access details ready. Please do not send passwords; we will request access through user roles.") + p("See you soon,<br>RK Digital Marketing")),
        text: `Your consultation is booked for ${d.when}. ${d.link || ""}`,
      };
    case "follow_up_reminder":
      return {
        subject: `Follow-ups due today: ${d.count}`,
        html: layout(siteUrl, "Follow-ups due", p(`${esc(d.count)} lead(s) need a follow-up today.`) +
          `<ul>${(d.leads || []).map((l: P) => `<li>${esc(l.id)} – ${esc(l.full_name)} (${esc(l.company)}, ${esc(l.country)}) – ${esc(l.status)}</li>`).join("")}</ul>` + btn(`${siteUrl}/admin/`, "Open CRM")),
        text: `${d.count} follow-ups due today.`,
      };
    case "proposal_follow_up":
      return {
        subject: `Following up on your proposal`,
        html: layout(siteUrl, "Any questions about the proposal?", p(`Hi ${first},`) + p(`I wanted to check whether you had a chance to review our proposal for ${esc(d.company)}. Happy to adjust the scope or answer questions on a quick call.`) + p("Kind regards,<br>RK Digital Marketing")),
        text: `Hi ${first}, checking in on our proposal for ${d.company}.`,
      };
    case "client_onboarding":
      return {
        subject: `Welcome to RK Digital Marketing – next steps`,
        html: layout(siteUrl, `Welcome aboard, ${first}!`, p("Thank you for choosing RK Digital Marketing. Here is what happens next:") +
          `<ol style="line-height:1.8"><li>We share your onboarding checklist and project timeline.</li><li>You grant access through user roles (never share passwords or one-time codes).</li><li>We hold a kickoff call and confirm deliverables.</li></ol>` + p("Kind regards,<br>RK Digital Marketing")),
        text: `Welcome to RK Digital Marketing, ${first}. We will share your onboarding checklist shortly.`,
      };
    case "payment_reminder":
      return {
        subject: `Payment reminder: invoice ${d.invoice_number}`,
        html: layout(siteUrl, "Friendly payment reminder", p(`Hi ${first},`) + p(`This is a reminder that invoice <strong>${esc(d.invoice_number)}</strong> for <strong>${esc(d.amount)}</strong> is due on ${esc(d.due_date)}.`) + p("If you have already paid, please ignore this message. Thank you!")),
        text: `Invoice ${d.invoice_number} for ${d.amount} is due on ${d.due_date}.`,
      };
    case "monthly_report":
      return {
        subject: `Your monthly report for ${d.month} is ready`,
        html: layout(siteUrl, `Your ${esc(d.month)} report`, p(`Hi ${first},`) + p("Your monthly performance report is ready. All figures come directly from your own analytics and ad accounts.") + (d.link ? btn(d.link, "View report") : "")),
        text: `Your monthly report for ${d.month} is ready. ${d.link || ""}`,
      };
  }
}

export async function enqueue(db: D1Database, n: { template: TemplateName; to: string | undefined; leadId?: string; payload: P; siteUrl: string }) {
  const { subject } = renderTemplate(n.template, n.payload, n.siteUrl);
  const approval = REQUIRES_APPROVAL.includes(n.template);
  await db
    .prepare(
      `INSERT INTO notifications (created_at, lead_id, template, to_email, subject, payload, status, requires_approval, last_error)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(nowIso(), n.leadId ?? null, n.template, n.to || "", subject, JSON.stringify(n.payload), approval ? "awaiting_approval" : "pending", approval ? 1 : 0, n.to ? null : "Recipient not configured")
    .run();
}

export async function sendEmail(env: Env, to: string, subject: string, html: string, text: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: env.EMAIL_FROM, to: [to], subject, html, text }),
  });
  const body = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
  if (!res.ok) throw new Error(body.message || `Resend HTTP ${res.status}`);
  return body.id || "";
}

/** Sends pending notifications. Safe to call repeatedly (cron + after each enquiry). */
export async function processQueue(env: Env, limit = 20): Promise<{ sent: number; failed: number; skipped: string | null }> {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) return { sent: 0, failed: 0, skipped: "Email credentials missing (RESEND_API_KEY / EMAIL_FROM)" };
  const site = env.SITE_URL || "";
  const { results } = await env.DB
    .prepare("SELECT * FROM notifications WHERE status = 'pending' AND attempts < 5 AND to_email != '' ORDER BY id LIMIT ?")
    .bind(limit)
    .all<{ id: number; template: TemplateName; to_email: string; payload: string }>();
  let sent = 0, failed = 0;
  for (const n of results) {
    try {
      const r = renderTemplate(n.template, JSON.parse(n.payload || "{}"), site);
      const id = await sendEmail(env, n.to_email, r.subject, r.html, r.text);
      await env.DB.prepare("UPDATE notifications SET status='sent', sent_at=?, provider_id=?, attempts=attempts+1, last_error=NULL WHERE id=?").bind(nowIso(), id, n.id).run();
      sent++;
    } catch (err) {
      failed++;
      logError("email.send", err);
      await env.DB
        .prepare("UPDATE notifications SET attempts=attempts+1, last_error=?, status=CASE WHEN attempts+1>=5 THEN 'failed' ELSE 'pending' END WHERE id=?")
        .bind(String(err instanceof Error ? err.message : err).slice(0, 300), n.id)
        .run();
    }
  }
  if (results.length) await audit(env.DB, "system", "email.queue_processed", "notifications", undefined, { sent, failed });
  return { sent, failed, skipped: null };
}
