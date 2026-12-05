"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { SITE, SERVICE_OPTIONS, COUNTRY_OPTIONS } from "@/lib/site";

type User = { sub?: string; email?: string; name: string; role: "owner" | "manager" | "viewer" };
type Lead = Record<string, any>;
type Tab = "leads" | "notifications" | "referrals" | "clients" | "automation" | "audit";

const STATUSES = ["new", "qualified", "contacted", "consultation", "proposal", "converted", "lost"] as const;
const STATUS_LABEL: Record<string, string> = { new: "New", qualified: "Qualified", contacted: "Contacted", consultation: "Consultation scheduled", proposal: "Proposal sent", converted: "Converted", lost: "Lost" };
const PRIORITY_CLS: Record<string, string> = { hot: "bg-accent/15 text-accent", warm: "bg-primary/10 text-primary", cold: "bg-muted text-body-muted" };
const TOKEN_KEY = "rk_admin_token";

function useApi(token: string | null, onAuthFail: () => void) {
  return useCallback(
    async (path: string, init: RequestInit = {}) => {
      const res = await fetch(`${SITE.apiBase}/api/admin${path}`, {
        ...init,
        headers: { ...(init.body ? { "content-type": "application/json" } : {}), ...(token ? { authorization: `Bearer ${token}` } : {}) },
      });
      if (res.status === 401) { onAuthFail(); throw new Error("Session expired"); }
      if (path.endsWith(".csv") || path === "/backup") return res;
      const j = await res.json();
      if (!res.ok || !j.ok) throw new Error(j.error || `HTTP ${res.status}`);
      return j;
    },
    [token, onAuthFail],
  );
}

export default function CrmApp() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = sessionStorage.getItem(TOKEN_KEY);
    if (t) setToken(t);
    setReady(true);
  }, []);
  const logout = useCallback(() => { sessionStorage.removeItem(TOKEN_KEY); setToken(null); setUser(null); }, []);
  const api = useApi(token, logout);

  useEffect(() => {
    if (token) api("/me").then((j) => setUser(j.user)).catch(() => {});
  }, [token, api]);

  if (!ready) return null;
  if (!SITE.apiBase) return <Notice text="NEXT_PUBLIC_API_BASE is not set. Configure the API URL to use the CRM." />;
  if (!token) return <Login onToken={(t) => { sessionStorage.setItem(TOKEN_KEY, t); setToken(t); }} />;
  if (!user) return <Notice text="Loading…" />;
  return <Dashboard api={api} user={user} onLogout={logout} />;
}

function Notice({ text }: { text: string }) {
  return <div className="container py-24 text-center text-body">{text}</div>;
}

function Login({ onToken }: { onToken: (t: string) => void }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setErr("");
    const fd = new FormData(e.currentTarget);
    try {
      const r = await fetch(`${SITE.apiBase}/api/admin/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || "Login failed");
      onToken(j.token);
    } catch (x) { setErr((x as Error).message); } finally { setBusy(false); }
  }
  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-16">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4 bg-white shadow-xl">
        <img src="/logo.jpeg" alt="RK Digital Marketing logo" className="mx-auto h-16 w-auto" />
        <h1 className="text-center text-xl font-bold">RK CRM sign in</h1>
        <label className="block text-xs font-semibold">Email<input name="email" type="email" required autoComplete="username" className="field mt-1" /></label>
        <label className="block text-xs font-semibold">Password<input name="password" type="password" required autoComplete="current-password" className="field mt-1" /></label>
        {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );
}

function Dashboard({ api, user, onLogout }: { api: ReturnType<typeof useApi>; user: User; onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("leads");
  const [stats, setStats] = useState<any>(null);
  const [openLead, setOpenLead] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);
  const bump = () => setRefresh((n) => n + 1);

  useEffect(() => { api("/stats").then(setStats).catch(() => {}); }, [api, refresh]);
  useEffect(() => {
    const read = () => { const m = location.hash.match(/lead=([A-Z0-9-]+)/); setOpenLead(m ? m[1] : null); };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const pendingEmails = (stats?.notifications?.pending ?? 0) + (stats?.notifications?.failed ?? 0);
  return (
    <div className="container py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img src="/logo.jpeg" alt="" className="h-10 w-auto" />
          <div><h1 className="text-xl font-bold">RK CRM</h1><p className="text-xs text-body-muted">Signed in as {user.name} · {user.role}</p></div>
        </div>
        <button className="btn-outline !py-2" onClick={onLogout}>Sign out</button>
      </div>

      {stats && !stats.emailConfigured && (
        <div role="status" className="mb-4 rounded-xl border border-accent/30 bg-accent/10 p-3 text-sm text-heading">
          Email is not configured yet. Enquiries are being saved; {pendingEmails} notification(s) are waiting and will send once RESEND_API_KEY and EMAIL_FROM are set.
        </div>
      )}

      {stats && (
        <ul className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-8">
          <Stat label="Total enquiries" value={stats.total} />
          {STATUSES.map((s) => <Stat key={s} label={STATUS_LABEL[s]} value={stats.statuses[s] ?? 0} />)}
        </ul>
      )}
      {stats && (
        <p className="mb-4 text-sm">Today: <strong>{stats.today}</strong> new · Follow-ups due: <strong className={stats.followUpsDue ? "text-accent" : ""}>{stats.followUpsDue}</strong> · Spam blocked: {stats.spam} · Emails pending: {pendingEmails}{stats.notifications?.awaiting_approval ? ` · Awaiting approval: ${stats.notifications.awaiting_approval}` : ""}</p>
      )}

      <nav className="mb-4 flex flex-wrap gap-2" aria-label="CRM sections">
        {(["leads", "notifications", "referrals", "clients", "automation", "audit"] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${tab === t ? "gradient-primary text-white" : "bg-card text-heading"}`}>{t}</button>
        ))}
      </nav>

      {tab === "leads" && <Leads api={api} refresh={refresh} />}
      {tab === "notifications" && <Notifications api={api} user={user} onChange={bump} />}
      {tab === "referrals" && <Referrals api={api} user={user} />}
      {tab === "clients" && <Clients api={api} />}
      {tab === "automation" && <Automation api={api} user={user} />}
      {tab === "audit" && <Audit api={api} />}

      {stats?.last30 && tab === "leads" && (
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Breakdown title="Leads by country (30 days)" rows={stats.last30.byCountry} />
          <Breakdown title="Leads by service (30 days)" rows={stats.last30.byService} />
          <Breakdown title="Leads by source (30 days)" rows={stats.last30.bySource} />
        </div>
      )}

      {openLead && <LeadDrawer id={openLead} api={api} user={user} onClose={() => { history.replaceState(null, "", location.pathname); setOpenLead(null); bump(); }} />}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return <li className="card !p-4"><p className="text-xs text-body-muted">{label}</p><p className="font-heading text-2xl font-bold text-heading">{value}</p></li>;
}

function Breakdown({ title, rows }: { title: string; rows: { k: string; n: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <div className="card bg-white">
      <h3 className="mb-3 text-sm font-semibold">{title}</h3>
      {rows.length === 0 ? <p className="text-sm text-body-muted">No data yet.</p> : (
        <ul className="space-y-2">{rows.map((r) => (
          <li key={r.k} className="text-xs"><div className="flex justify-between"><span>{r.k || "unknown"}</span><span>{r.n}</span></div>
            <div className="mt-1 h-2 rounded bg-muted"><div className="h-2 rounded gradient-primary" style={{ width: `${(r.n / max) * 100}%` }} /></div></li>
        ))}</ul>
      )}
    </div>
  );
}

function Leads({ api, refresh }: { api: ReturnType<typeof useApi>; refresh: number }) {
  const [f, setF] = useState({ q: "", status: "", country: "", service: "", priority: "", source: "", due: "", sort: "" });
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ leads: Lead[]; total: number; limit: number } | null>(null);
  const [err, setErr] = useState("");
  const qs = useMemo(() => {
    const p = new URLSearchParams();
    Object.entries(f).forEach(([k, v]) => v && p.set(k, v));
    return p;
  }, [f]);

  useEffect(() => {
    const p = new URLSearchParams(qs); p.set("page", String(page));
    api(`/leads?${p}`).then((j) => { setData(j); setErr(""); }).catch((e) => setErr(e.message));
  }, [api, qs, page, refresh]);

  async function exportCsv() {
    const res = (await api(`/leads.csv?${qs}`)) as Response;
    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `rk-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  }

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setPage(1); setF({ ...f, [k]: e.target.value }); };
  const sel = "field !w-auto !py-2";
  return (
    <section aria-label="Leads">
      <div className="mb-3 flex flex-wrap gap-2">
        <input className="field !w-64 !py-2" placeholder="Search name, email, company, ID…" value={f.q} onChange={set("q")} aria-label="Search leads" />
        <select className={sel} value={f.status} onChange={set("status")} aria-label="Status"><option value="">All statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select>
        <select className={sel} value={f.country} onChange={set("country")} aria-label="Country"><option value="">All countries</option>{COUNTRY_OPTIONS.map((c) => <option key={c}>{c}</option>)}</select>
        <select className={sel} value={f.service} onChange={set("service")} aria-label="Service"><option value="">All services</option>{SERVICE_OPTIONS.map((c) => <option key={c}>{c}</option>)}</select>
        <select className={sel} value={f.priority} onChange={set("priority")} aria-label="Priority"><option value="">All priorities</option><option value="hot">Hot</option><option value="warm">Warm</option><option value="cold">Cold</option></select>
        <select className={sel} value={f.source} onChange={set("source")} aria-label="Source"><option value="">All sources</option>{["organic_search", "google_ads", "meta_ads", "social", "referral", "directory", "email", "direct", "paid_other", "other"].map((s) => <option key={s}>{s}</option>)}</select>
        <select className={sel} value={f.due} onChange={set("due")} aria-label="Follow-up"><option value="">Any follow-up</option><option value="1">Follow-up due</option></select>
        <select className={sel} value={f.sort} onChange={set("sort")} aria-label="Sort"><option value="">Newest first</option><option value="priority">Highest priority</option></select>
        <button className="btn-outline !py-2" onClick={exportCsv}>Export CSV</button>
      </div>
      {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
      <div className="overflow-x-auto rounded-2xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-card text-xs uppercase text-body-muted"><tr>{["ID", "Date", "Name / Company", "Country", "Service", "Budget", "Priority", "Status", "Source", "Follow-up"].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr></thead>
          <tbody>
            {data?.leads.map((l) => (
              <tr key={l.id} className="cursor-pointer border-t border-border hover:bg-card" onClick={() => (location.hash = `lead=${l.id}`)}>
                <td className="px-3 py-2 font-mono text-xs text-primary">{l.id}</td>
                <td className="px-3 py-2 text-xs">{new Date(l.created_at).toLocaleDateString()}</td>
                <td className="px-3 py-2"><div className="font-semibold text-heading">{l.full_name}</div><div className="text-xs">{l.company}</div></td>
                <td className="px-3 py-2">{l.country}</td>
                <td className="px-3 py-2">{l.service}</td>
                <td className="px-3 py-2 text-xs">{l.budget}</td>
                <td className="px-3 py-2"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${PRIORITY_CLS[l.priority]}`}>{l.priority}</span></td>
                <td className="px-3 py-2 text-xs">{STATUS_LABEL[l.status]}</td>
                <td className="px-3 py-2 text-xs">{l.source}</td>
                <td className="px-3 py-2 text-xs">{l.follow_up_at ? new Date(l.follow_up_at).toLocaleDateString() : "—"}</td>
              </tr>
            ))}
            {data && data.leads.length === 0 && <tr><td colSpan={10} className="px-3 py-8 text-center text-body-muted">No leads match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
      {data && data.total > data.limit && (
        <div className="mt-3 flex items-center gap-3 text-sm">
          <button className="btn-outline !py-1.5" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {Math.ceil(data.total / data.limit)}</span>
          <button className="btn-outline !py-1.5" disabled={page * data.limit >= data.total} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </section>
  );
}

function LeadDrawer({ id, api, user, onClose }: { id: string; api: ReturnType<typeof useApi>; user: User; onClose: () => void }) {
  const [d, setD] = useState<any>(null);
  const [msg, setMsg] = useState("");
  const canEdit = user.role !== "viewer";
  const load = useCallback(() => api(`/leads/${id}`).then(setD).catch((e) => setMsg(e.message)), [api, id]);
  useEffect(() => { load(); }, [load]);

  async function patch(body: Record<string, unknown>) {
    try { await api(`/leads/${id}`, { method: "PATCH", body: JSON.stringify(body) }); setMsg("Saved"); load(); } catch (e) { setMsg((e as Error).message); }
  }
  async function addNote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = new FormData(form).get("body");
    try { await api(`/leads/${id}/notes`, { method: "POST", body: JSON.stringify({ body }) }); form.reset(); load(); } catch (x) { setMsg((x as Error).message); }
  }
  async function convert() {
    if (!confirm("Mark this lead as converted and create a client record?")) return;
    try { const j = await api(`/leads/${id}/convert`, { method: "POST", body: "{}" }); setMsg(`Client ${j.clientId} created`); load(); } catch (e) { setMsg((e as Error).message); }
  }

  const l = d?.lead;
  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-black/30" role="dialog" aria-modal="true" aria-label={`Lead ${id}`} onClick={onClose}>
      <div className="h-full w-full max-w-2xl overflow-y-auto bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div><p className="font-mono text-xs text-primary">{id}</p><h2 className="text-xl font-bold">{l?.full_name}</h2><p className="text-sm">{l?.company}</p></div>
          <button onClick={onClose} className="btn-outline !px-3 !py-1.5" aria-label="Close">✕</button>
        </div>
        {msg && <p role="status" className="mt-2 text-sm text-primary">{msg}</p>}
        {l && (
          <>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <label className="text-xs font-semibold">Status
                <select className="field mt-1 !py-2" value={l.status} disabled={!canEdit} onChange={(e) => patch({ status: e.target.value })}>{STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select>
              </label>
              <label className="text-xs font-semibold">Priority
                <select className="field mt-1 !py-2" value={l.priority} disabled={!canEdit} onChange={(e) => patch({ priority: e.target.value })}><option value="hot">Hot</option><option value="warm">Warm</option><option value="cold">Cold</option></select>
              </label>
              <label className="text-xs font-semibold">Follow-up date
                <input type="date" className="field mt-1 !py-2" disabled={!canEdit} defaultValue={l.follow_up_at?.slice(0, 10) || ""} onBlur={(e) => patch({ follow_up_at: e.target.value ? new Date(e.target.value + "T09:00:00").toISOString() : null })} />
              </label>
            </div>
            {canEdit && l.status !== "converted" && <button className="btn-primary mt-4 !py-2" onClick={convert}>Convert to client</button>}
            <dl className="mt-6 grid grid-cols-3 gap-x-4 gap-y-2 text-sm">
              {[["Email", <a key="e" className="text-primary" href={`mailto:${l.email}`}>{l.email}</a>], ["Phone", l.phone], ["Preferred contact", l.contact_method], ["Country", `${l.country}${l.ip_country ? ` (IP: ${l.ip_country})` : ""}`], ["Website", l.website && <a key="w" className="text-primary" href={l.website} target="_blank" rel="noopener noreferrer">{l.website}</a>], ["Industry", l.industry], ["Service", l.service], ["Budget", l.budget], ["Priority score", l.priority_score], ["Source", l.source], ["Campaign", [l.utm_source, l.utm_medium, l.utm_campaign].filter(Boolean).join(" / ")], ["Landing page", l.landing_page], ["Form", `${l.form_name || ""} ${l.page_url || ""}`], ["Received", new Date(l.created_at).toLocaleString()], ["Marketing consent", l.marketing_consent ? "Yes" : "No"], ["Spam score", l.spam_score]].map(([k, v]) => (
                <div key={String(k)} className="contents"><dt className="text-body-muted">{k}</dt><dd className="col-span-2 break-words text-heading">{v || "—"}</dd></div>
              ))}
            </dl>
            <h3 className="mt-6 font-semibold">Project description</h3>
            <p className="mt-1 whitespace-pre-wrap rounded-xl bg-card p-3 text-sm">{l.description}</p>

            <h3 className="mt-6 font-semibold">Notes</h3>
            {canEdit && <form onSubmit={addNote} className="mt-2 flex gap-2"><input name="body" className="field !py-2" placeholder="Add a note…" required /><button className="btn-primary !py-2">Add</button></form>}
            <ul className="mt-3 space-y-2">{d.notes.map((n: any) => <li key={n.id} className="rounded-xl bg-card p-3 text-sm"><p className="whitespace-pre-wrap">{n.body}</p><p className="mt-1 text-xs text-body-muted">{n.author} · {new Date(n.created_at).toLocaleString()}</p></li>)}</ul>

            <h3 className="mt-6 font-semibold">Emails</h3>
            <ul className="mt-2 space-y-1 text-xs">{d.notifications.map((n: any) => <li key={n.id}>{n.template} → {n.to_email || "(no recipient)"}: <strong>{n.status}</strong>{n.last_error ? ` (${n.last_error})` : ""}</li>)}</ul>

            <h3 className="mt-6 font-semibold">History</h3>
            <ul className="mt-2 space-y-1 text-xs">{d.events.map((e: any) => <li key={e.id}>{new Date(e.created_at).toLocaleString()} · {e.actor} · {e.type}{e.type !== "created" ? `: ${e.from_value ?? "—"} → ${e.to_value ?? "—"}` : ""}</li>)}</ul>
          </>
        )}
      </div>
    </div>
  );
}

function Notifications({ api, user, onChange }: { api: ReturnType<typeof useApi>; user: User; onChange: () => void }) {
  const [rows, setRows] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const load = useCallback(() => api("/notifications").then((j) => setRows(j.notifications)), [api]);
  useEffect(() => { load(); }, [load]);
  async function act(path: string) {
    try { const j = await api(path, { method: "POST", body: "{}" }); setMsg(j.skipped || (j.sent !== undefined ? `Sent ${j.sent}, failed ${j.failed}` : "Done")); load(); onChange(); } catch (e) { setMsg((e as Error).message); }
  }
  return (
    <section>
      <div className="mb-3 flex items-center gap-3">{user.role !== "viewer" && <button className="btn-primary !py-2" onClick={() => act("/notifications/process")}>Send pending now</button>}{msg && <span className="text-sm">{msg}</span>}</div>
      <Table cols={["Created", "Template", "To", "Status", "Attempts", "Error", ""]} rows={rows.map((n) => [new Date(n.created_at).toLocaleString(), n.template, n.to_email || "—", n.status, n.attempts, n.last_error || "", user.role === "owner" && n.status === "awaiting_approval" ? <span key="a" className="flex gap-2"><button className="text-primary underline" onClick={() => act(`/notifications/${n.id}/approve`)}>Approve</button><button className="text-destructive underline" onClick={() => act(`/notifications/${n.id}/cancel`)}>Cancel</button></span> : ""])} />
    </section>
  );
}

function Referrals({ api, user }: { api: ReturnType<typeof useApi>; user: User }) {
  const [rows, setRows] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const load = useCallback(() => api("/referrals").then((j) => setRows(j.referrals)), [api]);
  useEffect(() => { load(); }, [load]);
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    try { await api("/referrals", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) }); form.reset(); setMsg("Referral added"); load(); } catch (x) { setMsg((x as Error).message); }
  }
  async function setStatus(id: number, conversion_status: string) { await api(`/referrals/${id}`, { method: "PATCH", body: JSON.stringify({ conversion_status }) }); load(); }
  return (
    <section>
      {user.role !== "viewer" && (
        <form onSubmit={add} className="card mb-4 grid gap-2 bg-white md:grid-cols-3">
          <input name="partner_name" className="field !py-2" placeholder="Partner name *" required />
          <input name="partner_email" type="email" className="field !py-2" placeholder="Partner email" />
          <input name="referred_client" className="field !py-2" placeholder="Referred client *" required />
          <input name="referral_date" type="date" className="field !py-2" aria-label="Referral date" />
          <input name="commission_agreement" className="field !py-2" placeholder="Commission agreement (e.g. 10% of first invoice)" />
          <input name="lead_id" className="field !py-2" placeholder="Linked lead ID (optional)" />
          <button className="btn-primary !py-2 md:col-span-3">Add referral</button>
          {msg && <p className="text-sm md:col-span-3">{msg}</p>}
        </form>
      )}
      <Table cols={["Date", "Partner", "Referred client", "Lead", "Commission", "Status"]} rows={rows.map((r) => [r.referral_date, r.partner_name, r.referred_client, r.lead_id || "—", r.commission_agreement || "—",
        user.role === "viewer" ? r.conversion_status : <select key="s" className="field !w-auto !py-1" value={r.conversion_status} onChange={(e) => setStatus(r.id, e.target.value)}>{["pending", "converted", "lost", "paid"].map((s) => <option key={s}>{s}</option>)}</select>])} />
    </section>
  );
}

function Clients({ api }: { api: ReturnType<typeof useApi> }) {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { api("/clients").then((j) => setRows(j.clients)); }, [api]);
  return <Table cols={["Client ID", "Since", "Company", "Contact", "Email", "Country", "Status"]} rows={rows.map((c) => [c.id, new Date(c.created_at).toLocaleDateString(), c.company, c.contact_name, c.email, c.country, c.status])} />;
}

function Automation({ api, user }: { api: ReturnType<typeof useApi>; user: User }) {
  const [s, setS] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  useEffect(() => { api("/settings").then((j) => setS(j.settings)); }, [api]);
  async function toggle(k: string) {
    try { const j = await api("/settings", { method: "PUT", body: JSON.stringify({ [k]: s[k] === "on" ? "off" : "on" }) }); setS(j.settings); setMsg("Saved and logged"); } catch (e) { setMsg((e as Error).message); }
  }
  async function backup() {
    const res = (await api("/backup")) as Response;
    const a = document.createElement("a"); a.href = URL.createObjectURL(await res.blob()); a.download = `rk-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  }
  const label: Record<string, string> = {
    "automation.admin_notification": "Email RK about each new enquiry",
    "automation.customer_acknowledgement": "Send acknowledgement email to the enquirer",
    "automation.daily_digest": "Daily digest (08:00 IST)",
    "automation.weekly_report": "Weekly lead report (Monday 08:30 IST)",
    "automation.follow_up_reminders": "Daily follow-up reminders",
    "automation.client_onboarding": "Create onboarding records when a lead converts",
  };
  return (
    <section className="max-w-2xl space-y-3">
      <p className="text-sm text-body-muted">Only owners can change switches. Every change is recorded in the audit log. Proposals, invoices, payment reminders, onboarding emails and client reports always wait for owner approval.</p>
      {Object.entries(s).map(([k, v]) => (
        <div key={k} className="card flex items-center justify-between bg-white !p-4">
          <span className="text-sm">{label[k] || k}</span>
          <button role="switch" aria-checked={v === "on"} disabled={user.role !== "owner"} onClick={() => toggle(k)} className={`relative h-7 w-12 rounded-full transition ${v === "on" ? "gradient-primary" : "bg-muted"}`}>
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${v === "on" ? "left-6" : "left-1"}`} /><span className="sr-only">{label[k]}</span>
          </button>
        </div>
      ))}
      {msg && <p className="text-sm text-primary">{msg}</p>}
      {user.role === "owner" && <button className="btn-outline" onClick={backup}>Download full backup (JSON)</button>}
    </section>
  );
}

function Audit({ api }: { api: ReturnType<typeof useApi> }) {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { api("/audit").then((j) => setRows(j.audit)); }, [api]);
  return <Table cols={["Time", "Actor", "Action", "Entity", "Detail"]} rows={rows.map((a) => [new Date(a.created_at).toLocaleString(), a.actor, a.action, [a.entity, a.entity_id].filter(Boolean).join(" "), <code key="d" className="text-[11px]">{a.detail}</code>])} />;
}

function Table({ cols, rows }: { cols: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-card text-xs uppercase text-body-muted"><tr>{cols.map((c) => <th key={c} className="px-3 py-2">{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => <tr key={i} className="border-t border-border">{r.map((c, j) => <td key={j} className="px-3 py-2 align-top text-xs">{c}</td>)}</tr>)}
          {rows.length === 0 && <tr><td colSpan={cols.length} className="px-3 py-8 text-center text-body-muted">Nothing here yet.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
