import { type Env, audit, corsHeaders, isOn, json, logError, nowIso } from "./lib/core";
import { enqueue, processQueue } from "./lib/email";
import { createEnquiry } from "./routes/public";
import { handleAdmin } from "./routes/admin";

export async function route(req: Request, env: Env, ctx: Pick<ExecutionContext, "waitUntil">): Promise<Response> {
  const url = new URL(req.url);
  const cors = corsHeaders(req, env);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

  let res: Response;
  try {
    if (url.pathname === "/api/health") res = json({ ok: true, time: nowIso() });
    else if (url.pathname === "/api/enquiries" && req.method === "POST") res = await createEnquiry(req, env, ctx);
    else if (url.pathname.startsWith("/api/admin")) res = await handleAdmin(req, env, url);
    else res = json({ ok: false, error: "Not found" }, 404);
  } catch (err) {
    logError(`route ${req.method} ${url.pathname}`, err);
    res = json({ ok: false, error: "Server error" }, 500);
  }
  const h = new Headers(res.headers);
  for (const [k, v] of Object.entries(cors)) h.set(k, v);
  h.set("cache-control", "no-store");
  return new Response(res.body, { status: res.status, headers: h });
}

export async function runDaily(env: Env) {
  const r = await processQueue(env, 50);
  if (await isOn(env.DB, "automation.follow_up_reminders")) {
    const { results } = await env.DB
      .prepare("SELECT id, full_name, company, country, status FROM leads WHERE is_spam = 0 AND follow_up_at IS NOT NULL AND follow_up_at <= ? AND status NOT IN ('converted','lost') ORDER BY follow_up_at LIMIT 50")
      .bind(nowIso())
      .all();
    if (results.length) {
      await enqueue(env.DB, { template: "follow_up_reminder", to: env.ADMIN_NOTIFY_EMAIL, payload: { count: results.length, leads: results }, siteUrl: env.SITE_URL || "" });
      await processQueue(env, 5);
    }
  }
  await audit(env.DB, "cron", "cron.daily", undefined, undefined, r);
}

export default {
  fetch: (req: Request, env: Env, ctx: ExecutionContext) => route(req, env, ctx),
  async scheduled(event: ScheduledController, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(
      (async () => {
        try {
          if (event.cron === "30 2 * * *") await runDaily(env);
          else await processQueue(env, 50);
        } catch (err) {
          logError("cron", err);
        }
      })(),
    );
  },
};
