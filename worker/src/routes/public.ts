import { type Env, audit, isOn, json, logError, nowIso, rateLimit, sha256Hex } from "../lib/core";
import { type RawEnquiry, categoriseService, deriveSource, enquiryId, leadPriority, spamScore, validateEnquiry } from "../lib/enquiry";
import { enqueue, processQueue } from "../lib/email";

async function verifyTurnstile(env: Env, token: unknown, ip: string) {
  if (!env.TURNSTILE_SECRET) return true; // optional, free Cloudflare Turnstile
  if (typeof token !== "string" || !token) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", token);
  form.append("remoteip", ip);
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  const j = (await r.json().catch(() => ({}))) as { success?: boolean };
  return !!j.success;
}

export async function createEnquiry(req: Request, env: Env, ctx: Pick<ExecutionContext, "waitUntil">): Promise<Response> {
  const ip = req.headers.get("cf-connecting-ip") || "0.0.0.0";
  const ipHash = await sha256Hex(`${env.IP_HASH_SALT || "rk"}:${ip}`);

  if (!(await rateLimit(env.DB, `enq:${ipHash}`, 5, 600))) {
    return json({ ok: false, error: "Too many submissions. Please try again in a few minutes or email us." }, 429);
  }

  let raw: RawEnquiry;
  try {
    const len = Number(req.headers.get("content-length") || 0);
    if (len > 50_000) return json({ ok: false, error: "Payload too large" }, 413);
    raw = (await req.json()) as RawEnquiry;
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  if (!(await verifyTurnstile(env, raw.turnstile_token, ip))) return json({ ok: false, error: "Verification failed" }, 400);

  const v = validateEnquiry(raw);
  if (!v.ok) return json({ ok: false, errors: v.errors }, 422);
  const d = v.data;

  const spam = spamScore(raw, d);
  const isSpam = spam.score >= 50;
  const pr = leadPriority(d);
  const now = new Date();
  const id = enquiryId(now);
  const last = raw.last_touch || null;
  const first = raw.first_touch || null;
  const t = (last && Object.keys(last).length ? last : first) || {};
  const source = deriveSource(last, first);
  const cf = (req as Request & { cf?: { country?: string } }).cf;
  const ipCountry = cf?.country || req.headers.get("cf-ipcountry") || null;
  const ts = nowIso();
  const s = (v: unknown, n = 200) => (typeof v === "string" && v ? v.slice(0, n) : null);

  // 1) STORE FIRST. Email is handled separately and can never cause an enquiry to be lost.
  try {
    await env.DB
      .prepare(
        `INSERT INTO leads (id, created_at, updated_at, full_name, email, phone, company, country, country_code, ip_country, website, industry,
          service, service_category, budget, description, contact_method, consent, marketing_consent, priority, priority_score, spam_score, is_spam,
          status, source, utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, fbclid, referrer, landing_page, page_url, form_name,
          first_touch, ip_hash, user_agent)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .bind(
        id, ts, ts, d.full_name, d.email, d.phone, d.company, d.country, d.country_code, ipCountry, d.website, d.industry,
        d.service, categoriseService(d.service), d.budget, d.description, d.contact_method, 1, d.marketing_consent ? 1 : 0,
        isSpam ? "cold" : pr.priority, pr.score, spam.score, isSpam ? 1 : 0, isSpam ? "lost" : "new", source,
        s(t.utm_source), s(t.utm_medium), s(t.utm_campaign), s(t.utm_term), s(t.utm_content), s(t.gclid, 300), s(t.fbclid, 300),
        s(t.referrer, 300), s(t.landing_page, 300), d.page_url, d.form_name, first ? JSON.stringify(first).slice(0, 2000) : null,
        ipHash, s(req.headers.get("user-agent"), 300),
      )
      .run();
    await env.DB.prepare("INSERT INTO lead_events (lead_id, created_at, actor, type, to_value) VALUES (?, ?, 'public', 'created', ?)").bind(id, ts, JSON.stringify({ priority: pr, spam })).run();
  } catch (err) {
    logError("enquiry.store", err);
    return json({ ok: false, error: "We could not save your enquiry. Please email us directly." }, 500);
  }

  // 2) Queue notifications (best effort; failures here are logged, not surfaced).
  try {
    if (!isSpam) {
      const payload = { id, ...d, ip_country: ipCountry, source, utm_campaign: t.utm_campaign, landing_page: t.landing_page, priority: pr.priority, priority_score: pr.score };
      if (await isOn(env.DB, "automation.admin_notification")) {
        await enqueue(env.DB, { template: "admin_notification", to: env.ADMIN_NOTIFY_EMAIL, leadId: id, payload, siteUrl: env.SITE_URL || "" });
      }
      if (await isOn(env.DB, "automation.customer_acknowledgement")) {
        await enqueue(env.DB, { template: "enquiry_ack", to: d.email, leadId: id, payload, siteUrl: env.SITE_URL || "" });
      }
    }
    await audit(env.DB, "public", isSpam ? "lead.spam_flagged" : "lead.created", "lead", id, { source, priority: pr.priority, spam: spam.reasons });
    ctx.waitUntil(processQueue(env, 5).catch((e) => logError("enquiry.email", e)));
  } catch (err) {
    logError("enquiry.notify", err);
  }

  // Spam gets a normal-looking success so bots learn nothing.
  return json({ ok: true, id }, 201);
}
