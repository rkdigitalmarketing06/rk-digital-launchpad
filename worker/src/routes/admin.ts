import { type Env, type Role, type Session, audit, getSettings, hasRole, json, nowIso, rateLimit, sha256Hex, signSession, verifyPassword, verifySession } from "../lib/core";
import { STATUSES } from "../lib/enquiry";
import { processQueue } from "../lib/email";

const SESSION_HOURS = 12;

export function toCsv(rows: Record<string, unknown>[], cols: string[]) {
  const cell = (v: unknown) => {
    let s = v === null || v === undefined ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // spreadsheet formula injection guard
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\r\n");
}

export const LEAD_CSV_COLUMNS = [
  "id", "created_at", "status", "priority", "priority_score", "full_name", "email", "phone", "company", "country", "ip_country", "website",
  "industry", "service", "service_category", "budget", "contact_method", "source", "utm_source", "utm_medium", "utm_campaign", "landing_page",
  "follow_up_at", "assigned_to", "marketing_consent", "description",
];

async function login(req: Request, env: Env) {
  if (!env.SESSION_SECRET || env.SESSION_SECRET.length < 32) return json({ ok: false, error: "Server not configured (SESSION_SECRET)" }, 500);
  const ip = req.headers.get("cf-connecting-ip") || "0.0.0.0";
  if (!(await rateLimit(env.DB, `login:${await sha256Hex(ip)}`, 10, 900))) return json({ ok: false, error: "Too many attempts. Try again later." }, 429);
  const body = (await req.json().catch(() => ({}))) as { email?: string; password?: string };
  const email = String(body.email || "").trim().toLowerCase();
  const user = await env.DB.prepare("SELECT * FROM admin_users WHERE email = ? AND active = 1").bind(email).first<{ id: number; email: string; name: string; role: Role; password_hash: string }>();
  const ok = user ? await verifyPassword(String(body.password || ""), user.password_hash) : false;
  if (!user || !ok) {
    await audit(env.DB, email || "unknown", "auth.login_failed");
    return json({ ok: false, error: "Invalid email or password" }, 401);
  }
  const session: Session = { sub: user.email, name: user.name, role: user.role, exp: Math.floor(Date.now() / 1000) + SESSION_HOURS * 3600 };
  await env.DB.prepare("UPDATE admin_users SET last_login_at = ? WHERE id = ?").bind(nowIso(), user.id).run();
  await audit(env.DB, user.email, "auth.login");
  return json({ ok: true, token: await signSession(session, env.SESSION_SECRET), user: { email: user.email, name: user.name, role: user.role } });
}

async function requireSession(req: Request, env: Env): Promise<Session | null> {
  const h = req.headers.get("authorization") || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!token || !env.SESSION_SECRET) return null;
  return verifySession(token, env.SESSION_SECRET);
}

function buildLeadFilter(url: URL) {
  const where: string[] = [];
  const args: unknown[] = [];
  const q = url.searchParams.get("q")?.trim();
  if (q) {
    where.push("(id LIKE ? OR full_name LIKE ? OR email LIKE ? OR company LIKE ? OR description LIKE ?)");
    const like = `%${q}%`;
    args.push(like, like, like, like, like);
  }
  for (const f of ["status", "country", "service", "priority", "source", "service_category"]) {
    const v = url.searchParams.get(f);
    if (v) { where.push(`${f} = ?`); args.push(v); }
  }
  const from = url.searchParams.get("from"); if (from) { where.push("created_at >= ?"); args.push(from); }
  const to = url.searchParams.get("to"); if (to) { where.push("created_at <= ?"); args.push(to); }
  if (url.searchParams.get("spam") !== "1") where.push("is_spam = 0");
  if (url.searchParams.get("due") === "1") { where.push("follow_up_at IS NOT NULL AND follow_up_at <= ? AND status NOT IN ('converted','lost')"); args.push(nowIso()); }
  return { sql: where.length ? `WHERE ${where.join(" AND ")}` : "", args };
}

export async function handleAdmin(req: Request, env: Env, url: URL): Promise<Response> {
  const path = url.pathname.replace(/^\/api\/admin/, "") || "/";
  const m = req.method;

  if (path === "/login" && m === "POST") return login(req, env);

  const s = await requireSession(req, env);
  if (!s) return json({ ok: false, error: "Unauthorized" }, 401);
  const need = (r: Role) => (hasRole(s, r) ? null : json({ ok: false, error: "Forbidden" }, 403));

  if (path === "/me") return json({ ok: true, user: s });

  if (path === "/stats" && m === "GET") {
    const db = env.DB;
    const [byStatus, totals, pending, due, byCountry, byService, bySource] = await Promise.all([
      db.prepare("SELECT status, COUNT(*) n FROM leads WHERE is_spam = 0 GROUP BY status").all<{ status: string; n: number }>(),
      db.prepare("SELECT COUNT(*) total, SUM(CASE WHEN created_at >= ? THEN 1 ELSE 0 END) today, SUM(is_spam) spam FROM leads").bind(new Date().toISOString().slice(0, 10)).first<{ total: number; today: number; spam: number }>(),
      db.prepare("SELECT status, COUNT(*) n FROM notifications WHERE status IN ('pending','failed','awaiting_approval') GROUP BY status").all<{ status: string; n: number }>(),
      db.prepare("SELECT COUNT(*) n FROM leads WHERE follow_up_at IS NOT NULL AND follow_up_at <= ? AND status NOT IN ('converted','lost') AND is_spam = 0").bind(nowIso()).first<{ n: number }>(),
      db.prepare("SELECT country k, COUNT(*) n FROM leads WHERE is_spam = 0 AND created_at >= ? GROUP BY country ORDER BY n DESC").bind(new Date(Date.now() - 30 * 864e5).toISOString()).all(),
      db.prepare("SELECT service k, COUNT(*) n FROM leads WHERE is_spam = 0 AND created_at >= ? GROUP BY service ORDER BY n DESC").bind(new Date(Date.now() - 30 * 864e5).toISOString()).all(),
      db.prepare("SELECT source k, COUNT(*) n FROM leads WHERE is_spam = 0 AND created_at >= ? GROUP BY source ORDER BY n DESC").bind(new Date(Date.now() - 30 * 864e5).toISOString()).all(),
    ]);
    const statuses = Object.fromEntries(STATUSES.map((st) => [st, 0]));
    for (const r of byStatus.results) statuses[r.status] = r.n;
    return json({
      ok: true,
      statuses,
      total: (totals?.total ?? 0) - (totals?.spam ?? 0),
      today: totals?.today ?? 0,
      spam: totals?.spam ?? 0,
      notifications: Object.fromEntries(pending.results.map((r) => [r.status, r.n])),
      followUpsDue: due?.n ?? 0,
      last30: { byCountry: byCountry.results, byService: byService.results, bySource: bySource.results },
      emailConfigured: !!(env.RESEND_API_KEY && env.EMAIL_FROM),
    });
  }

  if (path === "/leads" && m === "GET") {
    const { sql, args } = buildLeadFilter(url);
    const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") || 25)));
    const page = Math.max(1, Number(url.searchParams.get("page") || 1));
    const sort = url.searchParams.get("sort") === "priority" ? "priority_score DESC, created_at DESC" : "created_at DESC";
    const [rows, count] = await Promise.all([
      env.DB.prepare(`SELECT id, created_at, full_name, email, company, country, service, budget, priority, priority_score, status, source, follow_up_at, is_spam FROM leads ${sql} ORDER BY ${sort} LIMIT ? OFFSET ?`).bind(...args, limit, (page - 1) * limit).all(),
      env.DB.prepare(`SELECT COUNT(*) n FROM leads ${sql}`).bind(...args).first<{ n: number }>(),
    ]);
    return json({ ok: true, leads: rows.results, total: count?.n ?? 0, page, limit });
  }

  if (path === "/leads.csv" && m === "GET") {
    const { sql, args } = buildLeadFilter(url);
    const rows = await env.DB.prepare(`SELECT * FROM leads ${sql} ORDER BY created_at DESC LIMIT 10000`).bind(...args).all<Record<string, unknown>>();
    await audit(env.DB, s.sub, "lead.csv_export", "lead", undefined, { count: rows.results.length });
    return new Response(toCsv(rows.results, LEAD_CSV_COLUMNS), {
      headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="rk-leads-${new Date().toISOString().slice(0, 10)}.csv"` },
    });
  }

  const leadMatch = path.match(/^\/leads\/(RK-[0-9]{8}-[0-9A-Z]{4})(\/notes|\/convert)?$/);
  if (leadMatch) {
    const id = leadMatch[1];
    const sub = leadMatch[2];
    const lead = await env.DB.prepare("SELECT * FROM leads WHERE id = ?").bind(id).first<Record<string, unknown>>();
    if (!lead) return json({ ok: false, error: "Not found" }, 404);

    if (!sub && m === "GET") {
      const [notes, events, notifs] = await Promise.all([
        env.DB.prepare("SELECT * FROM lead_notes WHERE lead_id = ? ORDER BY id DESC").bind(id).all(),
        env.DB.prepare("SELECT * FROM lead_events WHERE lead_id = ? ORDER BY id DESC").bind(id).all(),
        env.DB.prepare("SELECT id, created_at, template, to_email, status, attempts, last_error, sent_at FROM notifications WHERE lead_id = ? ORDER BY id DESC").bind(id).all(),
      ]);
      return json({ ok: true, lead, notes: notes.results, events: events.results, notifications: notifs.results });
    }

    if (!sub && m === "PATCH") {
      const deny = need("manager"); if (deny) return deny;
      const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
      const allowed: Record<string, (v: unknown) => boolean> = {
        status: (v) => (STATUSES as readonly string[]).includes(String(v)),
        priority: (v) => ["hot", "warm", "cold"].includes(String(v)),
        follow_up_at: (v) => v === null || !Number.isNaN(Date.parse(String(v))),
        assigned_to: (v) => v === null || (typeof v === "string" && v.length <= 120),
        lost_reason: (v) => v === null || (typeof v === "string" && v.length <= 300),
        is_spam: (v) => v === 0 || v === 1,
      };
      const sets: string[] = [];
      const args: unknown[] = [];
      const ts = nowIso();
      for (const [k, ok] of Object.entries(allowed)) {
        if (k in body) {
          if (!ok(body[k])) return json({ ok: false, error: `Invalid ${k}` }, 422);
          sets.push(`${k} = ?`);
          args.push(body[k]);
          if (String(lead[k] ?? "") !== String(body[k] ?? "")) {
            await env.DB.prepare("INSERT INTO lead_events (lead_id, created_at, actor, type, from_value, to_value) VALUES (?,?,?,?,?,?)").bind(id, ts, s.sub, k, lead[k] == null ? null : String(lead[k]), body[k] == null ? null : String(body[k])).run();
          }
        }
      }
      if (!sets.length) return json({ ok: false, error: "Nothing to update" }, 400);
      await env.DB.prepare(`UPDATE leads SET ${sets.join(", ")}, updated_at = ? WHERE id = ?`).bind(...args, ts, id).run();
      await audit(env.DB, s.sub, "lead.updated", "lead", id, body);
      return json({ ok: true });
    }

    if (sub === "/notes" && m === "POST") {
      const deny = need("manager"); if (deny) return deny;
      const body = (await req.json().catch(() => ({}))) as { body?: string };
      const text = String(body.body || "").trim().slice(0, 5000);
      if (!text) return json({ ok: false, error: "Note is empty" }, 422);
      await env.DB.prepare("INSERT INTO lead_notes (lead_id, created_at, author, body) VALUES (?,?,?,?)").bind(id, nowIso(), s.sub, text).run();
      return json({ ok: true }, 201);
    }

    if (sub === "/convert" && m === "POST") {
      const deny = need("manager"); if (deny) return deny;
      if (lead.client_id) return json({ ok: true, clientId: lead.client_id, existing: true });
      const clientId = `CL-${String(id).slice(3)}`;
      const ts = nowIso();
      await env.DB.batch([
        env.DB.prepare("INSERT INTO clients (id, created_at, lead_id, company, contact_name, email, phone, country, website, services) VALUES (?,?,?,?,?,?,?,?,?,?)")
          .bind(clientId, ts, id, lead.company, lead.full_name, lead.email, lead.phone, lead.country, lead.website, JSON.stringify([lead.service_category])),
        env.DB.prepare("UPDATE leads SET status = 'converted', client_id = ?, updated_at = ? WHERE id = ?").bind(clientId, ts, id),
        env.DB.prepare("INSERT INTO lead_events (lead_id, created_at, actor, type, from_value, to_value) VALUES (?,?,?,?,?,?)").bind(id, ts, s.sub, "status", String(lead.status), "converted"),
      ]);
      await audit(env.DB, s.sub, "lead.converted", "client", clientId, { lead: id });
      return json({ ok: true, clientId }, 201);
    }
  }

  if (path === "/notifications" && m === "GET") {
    const st = url.searchParams.get("status");
    const rows = st
      ? await env.DB.prepare("SELECT id, created_at, lead_id, template, to_email, subject, status, attempts, last_error, sent_at, requires_approval FROM notifications WHERE status = ? ORDER BY id DESC LIMIT 200").bind(st).all()
      : await env.DB.prepare("SELECT id, created_at, lead_id, template, to_email, subject, status, attempts, last_error, sent_at, requires_approval FROM notifications ORDER BY id DESC LIMIT 200").all();
    return json({ ok: true, notifications: rows.results, emailConfigured: !!(env.RESEND_API_KEY && env.EMAIL_FROM) });
  }

  const approveMatch = path.match(/^\/notifications\/(\d+)\/(approve|cancel)$/);
  if (approveMatch && m === "POST") {
    const deny = need("owner"); if (deny) return deny;
    const [, nid, action] = approveMatch;
    if (action === "approve") await env.DB.prepare("UPDATE notifications SET status = 'pending', approved_by = ? WHERE id = ? AND status = 'awaiting_approval'").bind(s.sub, nid).run();
    else await env.DB.prepare("UPDATE notifications SET status = 'skipped' WHERE id = ? AND status IN ('awaiting_approval','pending','failed')").bind(nid).run();
    await audit(env.DB, s.sub, `notification.${action}`, "notification", nid);
    return json({ ok: true });
  }

  if (path === "/notifications/process" && m === "POST") {
    const deny = need("manager"); if (deny) return deny;
    await env.DB.prepare("UPDATE notifications SET status = 'pending', attempts = 0 WHERE status = 'failed'").run();
    const r = await processQueue(env, 50);
    await audit(env.DB, s.sub, "email.manual_process", "notifications", undefined, r);
    return json({ ok: true, ...r });
  }

  if (path === "/settings" && m === "GET") return json({ ok: true, settings: await getSettings(env.DB) });
  if (path === "/settings" && m === "PUT") {
    const deny = need("owner"); if (deny) return deny;
    const body = (await req.json().catch(() => ({}))) as Record<string, string>;
    const current = await getSettings(env.DB);
    for (const [k, v] of Object.entries(body)) {
      if (!(k in current) || !["on", "off"].includes(v)) return json({ ok: false, error: `Invalid setting ${k}` }, 422);
      await env.DB.prepare("UPDATE settings SET value = ?, updated_at = ?, updated_by = ? WHERE key = ?").bind(v, nowIso(), s.sub, k).run();
      await audit(env.DB, s.sub, "automation.switch", "setting", k, { from: current[k], to: v });
    }
    return json({ ok: true, settings: await getSettings(env.DB) });
  }

  if (path === "/audit" && m === "GET") {
    const rows = await env.DB.prepare("SELECT * FROM audit_log ORDER BY id DESC LIMIT 300").all();
    return json({ ok: true, audit: rows.results });
  }

  if (path === "/referrals" && m === "GET") {
    const rows = await env.DB.prepare("SELECT * FROM referrals ORDER BY referral_date DESC, id DESC").all();
    return json({ ok: true, referrals: rows.results });
  }
  if (path === "/referrals" && m === "POST") {
    const deny = need("manager"); if (deny) return deny;
    const b = (await req.json().catch(() => ({}))) as Record<string, string>;
    if (!b.partner_name?.trim() || !b.referred_client?.trim()) return json({ ok: false, error: "Partner name and referred client are required" }, 422);
    const date = b.referral_date && !Number.isNaN(Date.parse(b.referral_date)) ? b.referral_date : nowIso().slice(0, 10);
    const status = ["pending", "converted", "lost", "paid"].includes(b.conversion_status) ? b.conversion_status : "pending";
    const r = await env.DB.prepare("INSERT INTO referrals (created_at, partner_name, partner_email, referred_client, lead_id, referral_date, commission_agreement, conversion_status, notes) VALUES (?,?,?,?,?,?,?,?,?) RETURNING id")
      .bind(nowIso(), b.partner_name.trim().slice(0, 120), b.partner_email?.slice(0, 200) || null, b.referred_client.trim().slice(0, 160), b.lead_id || null, date, b.commission_agreement?.slice(0, 500) || null, status, b.notes?.slice(0, 2000) || null)
      .first<{ id: number }>();
    await audit(env.DB, s.sub, "referral.created", "referral", String(r?.id));
    return json({ ok: true, id: r?.id }, 201);
  }
  const refMatch = path.match(/^\/referrals\/(\d+)$/);
  if (refMatch && m === "PATCH") {
    const deny = need("manager"); if (deny) return deny;
    const b = (await req.json().catch(() => ({}))) as Record<string, string>;
    if (b.conversion_status && !["pending", "converted", "lost", "paid"].includes(b.conversion_status)) return json({ ok: false, error: "Invalid status" }, 422);
    await env.DB.prepare("UPDATE referrals SET conversion_status = COALESCE(?, conversion_status), commission_agreement = COALESCE(?, commission_agreement), notes = COALESCE(?, notes), lead_id = COALESCE(?, lead_id) WHERE id = ?")
      .bind(b.conversion_status ?? null, b.commission_agreement ?? null, b.notes ?? null, b.lead_id ?? null, refMatch[1]).run();
    await audit(env.DB, s.sub, "referral.updated", "referral", refMatch[1], b);
    return json({ ok: true });
  }

  if (path === "/clients" && m === "GET") {
    const rows = await env.DB.prepare("SELECT * FROM clients ORDER BY created_at DESC").all();
    return json({ ok: true, clients: rows.results });
  }

  if (path === "/backup" && m === "GET") {
    const deny = need("owner"); if (deny) return deny;
    const tables = ["leads", "lead_notes", "lead_events", "notifications", "referrals", "clients", "settings", "audit_log"];
    const out: Record<string, unknown[]> = {};
    for (const t of tables) out[t] = (await env.DB.prepare(`SELECT * FROM ${t}`).all()).results;
    await audit(env.DB, s.sub, "backup.exported");
    return new Response(JSON.stringify({ exported_at: nowIso(), ...out }), {
      headers: { "content-type": "application/json", "content-disposition": `attachment; filename="rk-backup-${nowIso().slice(0, 10)}.json"` },
    });
  }

  return json({ ok: false, error: "Not found" }, 404);
}
