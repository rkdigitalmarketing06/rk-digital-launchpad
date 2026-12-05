# Technical Notes

## Brand (from the existing project — do not change without RK's approval)

Source: `src/index.css` and `tailwind.config.ts` of the original site, and `public/logo.jpeg`.

| Token | HSL | Hex | Use |
|---|---|---|---|
| Primary (purple) | 262 72% 55% | `#763adf` | Buttons, links, highlights |
| Accent (orange) | 24 100% 50% | `#ff6600` | Accents, gradient end, tags |
| Heading (navy) | 240 33% 14% | `#18182f` | Headings |
| Body text | 0 0% 27% | `#454545` | Paragraphs |
| Muted text | 0 0% 40% | `#666666` | Secondary text |
| Card background | 250 50% 98% | `#f8f7fc` | Sections, cards |
| Dark background | 0 0% 5% | `#0d0d0d` | Footer |
| Border | 250 20% 90% | — | Borders |

- Signature gradient: `linear-gradient(135deg, hsl(262,72%,55%), hsl(24,100%,50%))` (matches the purple→orange arrow in the logo).
- Fonts: Poppins (headings, 500–800) and Inter (body). Self-hosted via `next/font` at build time.
- Radius: 1rem.
- Logo: `public/logo.jpeg` (450×410). Used unmodified. A transparent PNG/SVG version would improve the header and emails; RK to supply.

## Architecture

```
rk-digital-launchpad/
├── (root)        Original Vite + React site — untouched, still deployed to GitHub Pages by .github/workflows/deploy.yml
├── web/          New Next.js 16 site (App Router, TypeScript, Tailwind 3), static export → Cloudflare Pages
│   ├── src/content/   All page copy as typed data (services, countries, blog, pricing, portfolio)
│   ├── src/components Reusable blocks, enquiry form, analytics (consent-gated)
│   └── src/app/admin  CRM single-page app (client-side, talks to the Worker API)
└── worker/       Cloudflare Worker API + D1 database
    ├── migrations/    D1 SQL migrations
    ├── src/lib/       enquiry logic (pure), core (auth, rate limit, settings, audit), email (templates + queue)
    ├── src/routes/    public.ts (POST /api/enquiries), admin.ts (/api/admin/*)
    ├── scripts/       create-admin.mjs (prints SQL to create an admin user)
    └── test/          Vitest tests with a node:sqlite D1 shim
```

Why static export + separate Worker: the website is pure static HTML (fast, free to host, crawlable for SEO), and only the
API runs as a Worker. This keeps the site inside free tiers and avoids a Next.js server runtime.

The new site lives in `web/` so the existing working site is not overwritten. Cut-over (pointing the domain at Cloudflare
Pages) needs RK's approval — see TODO.md.

## Enquiry pipeline (Phase 4)

`POST /api/enquiries` → rate limit (5 per 10 min per hashed IP) → optional Turnstile → validate & normalise →
spam score (honeypot, time-to-submit, links, spam terms) → priority score → derive source from UTM/referrer →
**INSERT lead** → insert `lead_events` row → queue `admin_notification` + `enquiry_ack` rows in `notifications` →
audit log → `waitUntil(processQueue)` → `201 {ok, id}`.

- Storage happens before and independently of email. If Resend is down or unconfigured, rows stay `pending` and are
  retried by cron (max 5 attempts) and by "Send pending now" in the CRM.
- Spam (score ≥ 50) is stored with `is_spam=1, status=lost`, no emails, and still gets a 201 so bots learn nothing.
- Enquiry ID format: `RK-YYYYMMDD-XXXX` (Crockford base32).
- Priority rules (editable in `worker/src/lib/enquiry.ts → leadPriority`): budget band, target country, service type,
  business email domain, website present, brief detail, phone. ≥60 hot, ≥35 warm, else cold.
- Sources: google_ads, meta_ads, paid_other, organic_search, social, directory, referral, email, direct, other.
- Raw IPs are never stored; only `sha256(IP_HASH_SALT:ip)`.

## Admin / CRM (Phase 5)

- Auth: email + password, PBKDF2-SHA256 100,000 iterations (the Workers maximum), HMAC-signed 12-hour bearer token.
  Login rate limit 10 per 15 min per IP. Token kept in `sessionStorage`.
- Roles: `owner` (everything incl. automation switches, approvals, backups), `manager` (edit leads, notes, convert,
  referrals, send queue), `viewer` (read only).
- Recommended extra layer (free): put `/admin*` behind Cloudflare Access (Zero Trust free plan, up to 50 users).
- CSV export guards against spreadsheet formula injection.
- Every important action is written to `audit_log`.
- Emails that need approval (`proposal_follow_up`, `client_onboarding`, `payment_reminder`, `monthly_report`) are queued
  as `awaiting_approval` and only an owner can release them.

## Free-tier limits checked on 2026-12-05

| Service | Free allowance | Source |
|---|---|---|
| Cloudflare Workers | 100,000 requests/day, 10 ms CPU per request, 5 cron triggers/account, 50 subrequests/request | [Workers limits](https://developers.cloudflare.com/workers/platform/limits) |
| Cloudflare D1 | 5 M rows read/day, 100k rows written/day, 5 GB storage, 10 databases; queries blocked until 00:00 UTC if exceeded | [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) |
| Resend | 100 emails/day, 3,000/month, 3 domains, 10 req/s | [Resend quotas](https://resend.com/docs/knowledge-base/account-quotas-and-limits) |
| Cloudflare Pages | Static hosting; check build/month limits before go-live | — |

Notes:
- Each enquiry writes about 6–8 D1 rows (lead, event, 2 notifications, audit, rate limit) — far below 100k/day.
- PBKDF2 at 100k iterations may approach the 10 ms CPU limit on the free plan during login. If logins fail with CPU
  errors, either protect `/admin` with Cloudflare Access and lower iterations, or upgrade (paid, needs RK approval).
- Resend's 100/day cap: each enquiry uses 2 emails (admin + acknowledgement). Above ~45 enquiries/day, emails queue and
  continue the next day; enquiries are never lost.

## Running locally

```bash
# API
cd worker && npm install
cp ../.env.example .dev.vars   # then fill SESSION_SECRET, IP_HASH_SALT, ADMIN_NOTIFY_EMAIL
npm run db:migrate:local
ADMIN_PASSWORD='choose-a-long-password' node scripts/create-admin.mjs you@example.com "Your Name" owner > /tmp/admin.sql
npx wrangler d1 execute rk_crm --local --file /tmp/admin.sql
npm run dev                     # http://localhost:8787

# Website
cd web && npm install
echo "NEXT_PUBLIC_API_BASE=http://localhost:8787" > .env.local
npm run dev                     # http://localhost:3000, CRM at /admin
```

## Tests

- `cd worker && npm test` — 48 tests: validation, spam, priority, attribution, IDs, full API flow incl. email failure,
  rate limiting, roles, CSV export, conversion, referrals, approval queue.
- `cd worker && npx tsc --noEmit` and `cd web && npx tsc --noEmit` — type checks.
- `cd web && npm run build` — builds all static pages.

## Errors and solutions log

| Date | Problem | Solution |
|---|---|---|
| 2026-12-05 | A malformed admin token (`forged.token`) made `atob` throw → 500 instead of 401 | Wrapped signature decoding in try/catch in `verifySession` |
| 2026-12-05 | Next.js warned about multiple lockfiles (repo root + web/) | Set `turbopack.root` in `web/next.config.mjs` |
| 2026-12-05 | Next 16 reconfigured `tsconfig.json` (`jsx: react-jsx`) on first build | Accepted; expected for Next 16 |
| 2026-12-05 | npm installed TypeScript 7 by default | Pinned TypeScript 5 for Next.js/Wrangler compatibility |
