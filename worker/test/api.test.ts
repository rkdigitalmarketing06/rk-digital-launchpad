import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { route } from "../src/index";
import { hashPassword } from "../src/lib/core";
import type { Env } from "../src/lib/core";
import { createTestDb } from "./d1-shim";
import { good } from "./enquiry.test";

const ctx = { waitUntil: (p: Promise<unknown>) => void p.catch(() => {}) };
let env: Env;
let raw: ReturnType<typeof createTestDb>["raw"];
let ipCounter = 0;

function req(path: string, init: RequestInit & { ip?: string; token?: string } = {}) {
  const h = new Headers(init.headers);
  h.set("cf-connecting-ip", init.ip || `10.0.0.${++ipCounter}`);
  h.set("origin", "https://rkdigitalmarketing.co.in");
  if (init.body) h.set("content-type", "application/json");
  if (init.token) h.set("authorization", `Bearer ${init.token}`);
  return route(new Request(`https://api.test${path}`, { ...init, headers: h }), env, ctx);
}
const post = (path: string, body: unknown, extra: { ip?: string; token?: string } = {}) => req(path, { method: "POST", body: JSON.stringify(body), ...extra });

async function addAdmin(email: string, role: string, password = "correct horse battery") {
  raw.prepare("INSERT INTO admin_users (email, name, role, password_hash, created_at) VALUES (?,?,?,?,?)").run(email, email.split("@")[0], role, await hashPassword(password, 1000), new Date().toISOString());
}
async function tokenFor(email: string, password = "correct horse battery") {
  const r = await post("/api/admin/login", { email, password });
  return ((await r.json()) as { token: string }).token;
}

beforeEach(() => {
  const t = createTestDb();
  raw = t.raw;
  env = {
    DB: t.d1,
    ALLOWED_ORIGINS: "https://rkdigitalmarketing.co.in",
    SITE_URL: "https://rkdigitalmarketing.co.in",
    ADMIN_NOTIFY_EMAIL: "owner@example.com",
    SESSION_SECRET: "x".repeat(40),
    IP_HASH_SALT: "salt",
  };
});
afterEach(() => vi.unstubAllGlobals());

describe("POST /api/enquiries", () => {
  it("stores a valid enquiry, returns an ID and queues emails even without email credentials", async () => {
    const r = await post("/api/enquiries", { ...good, last_touch: { utm_source: "google", utm_medium: "cpc", utm_campaign: "usa-web", gclid: "abc" } });
    expect(r.status).toBe(201);
    expect(r.headers.get("access-control-allow-origin")).toBe("https://rkdigitalmarketing.co.in");
    const { id } = (await r.json()) as { id: string };
    expect(id).toMatch(/^RK-\d{8}-/);
    const lead = raw.prepare("SELECT * FROM leads WHERE id = ?").get(id) as Record<string, unknown>;
    expect(lead).toMatchObject({ status: "new", source: "google_ads", utm_campaign: "usa-web", country_code: "US", service_category: "website", is_spam: 0 });
    expect(lead.ip_hash).not.toContain("10.0.0");
    const notifs = raw.prepare("SELECT template, status FROM notifications WHERE lead_id = ? ORDER BY template").all(id);
    expect(notifs).toEqual([
      { template: "admin_notification", status: "pending" },
      { template: "enquiry_ack", status: "pending" },
    ]);
  });

  it("never loses an enquiry when the email provider fails", async () => {
    env.RESEND_API_KEY = "re_test";
    env.EMAIL_FROM = "RK <hello@example.com>";
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ message: "provider down" }), { status: 500 })));
    const r = await post("/api/enquiries", good);
    expect(r.status).toBe(201);
    const { id } = (await r.json()) as { id: string };
    await new Promise((res) => setTimeout(res, 50));
    expect(raw.prepare("SELECT COUNT(*) n FROM leads WHERE id = ?").get(id)).toEqual({ n: 1 });
    const n = raw.prepare("SELECT status, attempts, last_error FROM notifications WHERE lead_id = ? AND template = 'admin_notification'").get(id) as Record<string, unknown>;
    expect(n.status).toBe("pending");
    expect(n.attempts).toBe(1);
    expect(n.last_error).toBe("provider down");
  });

  it("sends emails when the provider works", async () => {
    env.RESEND_API_KEY = "re_test";
    env.EMAIL_FROM = "RK <hello@example.com>";
    const f = vi.fn(async () => new Response(JSON.stringify({ id: "email_1" }), { status: 200 }));
    vi.stubGlobal("fetch", f);
    const r = await post("/api/enquiries", good);
    const { id } = (await r.json()) as { id: string };
    await new Promise((res) => setTimeout(res, 50));
    expect(f).toHaveBeenCalledTimes(2);
    const sent = raw.prepare("SELECT COUNT(*) n FROM notifications WHERE lead_id = ? AND status = 'sent'").get(id);
    expect(sent).toEqual({ n: 2 });
  });

  it("returns field errors for invalid input", async () => {
    const r = await post("/api/enquiries", { ...good, email: "bad" });
    expect(r.status).toBe(422);
    expect(((await r.json()) as { errors: Record<string, string> }).errors.email).toBeTruthy();
  });

  it("stores spam flagged, sends no emails, and still returns success", async () => {
    const r = await post("/api/enquiries", { ...good, company_fax: "bot" });
    expect(r.status).toBe(201);
    const { id } = (await r.json()) as { id: string };
    expect(raw.prepare("SELECT is_spam, status FROM leads WHERE id = ?").get(id)).toEqual({ is_spam: 1, status: "lost" });
    expect(raw.prepare("SELECT COUNT(*) n FROM notifications WHERE lead_id = ?").get(id)).toEqual({ n: 0 });
  });

  it("rate limits repeated submissions from one IP", async () => {
    const codes = [];
    for (let i = 0; i < 6; i++) codes.push((await post("/api/enquiries", good, { ip: "1.2.3.4" })).status);
    expect(codes).toEqual([201, 201, 201, 201, 201, 429]);
  });

  it("respects the customer acknowledgement automation switch", async () => {
    raw.prepare("UPDATE settings SET value = 'off' WHERE key = 'automation.customer_acknowledgement'").run();
    const { id } = (await (await post("/api/enquiries", good)).json()) as { id: string };
    expect(raw.prepare("SELECT template FROM notifications WHERE lead_id = ?").all(id)).toEqual([{ template: "admin_notification" }]);
  });
});

describe("admin API", () => {
  it("rejects unauthenticated and bad logins", async () => {
    expect((await req("/api/admin/leads")).status).toBe(401);
    await addAdmin("owner@example.com", "owner");
    expect((await post("/api/admin/login", { email: "owner@example.com", password: "wrong" })).status).toBe(401);
    expect((await req("/api/admin/leads", { token: "forged.token" })).status).toBe(401);
  });

  it("supports the full lead workflow for a manager", async () => {
    await addAdmin("mgr@example.com", "manager");
    const token = await tokenFor("mgr@example.com");
    const { id } = (await (await post("/api/enquiries", { ...good, description: "=HYPERLINK(\"http://evil\") please build our website" })).json()) as { id: string };

    const stats = (await (await req("/api/admin/stats", { token })).json()) as { statuses: Record<string, number>; total: number; emailConfigured: boolean; notifications: Record<string, number> };
    expect(stats.total).toBe(1);
    expect(stats.statuses.new).toBe(1);
    expect(stats.emailConfigured).toBe(false);
    expect(stats.notifications.pending).toBe(2);

    const list = (await (await req("/api/admin/leads?q=Acme&country=United%20States", { token })).json()) as { leads: { id: string }[]; total: number };
    expect(list.total).toBe(1);
    expect(list.leads[0].id).toBe(id);

    const patch = await req(`/api/admin/leads/${id}`, { method: "PATCH", token, body: JSON.stringify({ status: "qualified", follow_up_at: "2026-12-06T09:00:00Z" }) });
    expect(patch.status).toBe(200);
    expect((await req(`/api/admin/leads/${id}`, { method: "PATCH", token, body: JSON.stringify({ status: "bogus" }) })).status).toBe(422);
    expect((await post(`/api/admin/leads/${id}/notes`, { body: "Called, wants a quote" }, { token })).status).toBe(201);

    const detail = (await (await req(`/api/admin/leads/${id}`, { token })).json()) as { lead: { status: string }; notes: unknown[]; events: { type: string }[] };
    expect(detail.lead.status).toBe("qualified");
    expect(detail.notes).toHaveLength(1);
    expect(detail.events.map((e) => e.type)).toEqual(expect.arrayContaining(["created", "status", "follow_up_at"]));

    const csv = await (await req("/api/admin/leads.csv", { token })).text();
    expect(csv.split("\r\n")[0]).toContain("id,created_at,status");
    expect(csv).toContain(`"'=HYPERLINK(""http://evil"")`);

    const conv = (await (await post(`/api/admin/leads/${id}/convert`, {}, { token })).json()) as { clientId: string };
    expect(conv.clientId).toMatch(/^CL-/);
    expect(raw.prepare("SELECT status FROM leads WHERE id = ?").get(id)).toEqual({ status: "converted" });

    const audit = raw.prepare("SELECT action FROM audit_log").all().map((r) => (r as { action: string }).action);
    expect(audit).toEqual(expect.arrayContaining(["lead.created", "auth.login", "lead.updated", "lead.csv_export", "lead.converted"]));
  });

  it("enforces roles: viewers read only, only owners change automation switches", async () => {
    await addAdmin("view@example.com", "viewer");
    await addAdmin("own@example.com", "owner");
    const viewer = await tokenFor("view@example.com");
    const owner = await tokenFor("own@example.com");
    const { id } = (await (await post("/api/enquiries", good)).json()) as { id: string };
    expect((await req(`/api/admin/leads/${id}`, { token: viewer })).status).toBe(200);
    expect((await req(`/api/admin/leads/${id}`, { method: "PATCH", token: viewer, body: JSON.stringify({ status: "lost" }) })).status).toBe(403);
    expect((await req("/api/admin/settings", { method: "PUT", token: viewer, body: JSON.stringify({ "automation.daily_digest": "off" }) })).status).toBe(403);
    const ok = await req("/api/admin/settings", { method: "PUT", token: owner, body: JSON.stringify({ "automation.daily_digest": "off" }) });
    expect(((await ok.json()) as { settings: Record<string, string> }).settings["automation.daily_digest"]).toBe("off");
    expect((await req("/api/admin/settings", { method: "PUT", token: owner, body: JSON.stringify({ "automation.unknown": "off" }) })).status).toBe(422);
  });

  it("tracks referrals", async () => {
    await addAdmin("mgr@example.com", "manager");
    const token = await tokenFor("mgr@example.com");
    const r = await post("/api/admin/referrals", { partner_name: "Partner Co", referred_client: "Client Ltd", commission_agreement: "10% of first invoice" }, { token });
    expect(r.status).toBe(201);
    const { id } = (await r.json()) as { id: number };
    expect((await req(`/api/admin/referrals/${id}`, { method: "PATCH", token, body: JSON.stringify({ conversion_status: "converted" }) })).status).toBe(200);
    const list = (await (await req("/api/admin/referrals", { token })).json()) as { referrals: { conversion_status: string }[] };
    expect(list.referrals[0].conversion_status).toBe("converted");
  });

  it("holds approval-required emails until an owner approves", async () => {
    await addAdmin("own@example.com", "owner");
    const owner = await tokenFor("own@example.com");
    const { enqueue } = await import("../src/lib/email");
    await enqueue(env.DB, { template: "payment_reminder", to: "client@example.com", payload: { full_name: "Jane", invoice_number: "INV-1", amount: "$500", due_date: "2026-12-31" }, siteUrl: "" });
    const n = raw.prepare("SELECT id, status FROM notifications WHERE template = 'payment_reminder'").get() as { id: number; status: string };
    expect(n.status).toBe("awaiting_approval");
    await post(`/api/admin/notifications/${n.id}/approve`, {}, { token: owner });
    expect(raw.prepare("SELECT status, approved_by FROM notifications WHERE id = ?").get(n.id)).toEqual({ status: "pending", approved_by: "own@example.com" });
  });
});
