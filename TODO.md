# TODO

## Waiting on RK (decisions, credentials, assets)

- [ ] Approve moving hosting from GitHub Pages to Cloudflare Pages (free) and provide Cloudflare account access.
- [ ] Resend account + verify sending domain (DNS records on rkdigitalmarketing.co.in).
- [ ] Notification inbox and first owner admin login.
- [ ] GA4 ID, Meta Pixel ID, Search Console access.
- [ ] Genuine portfolio items / case studies with written client permission.
- [ ] Price list for the pricing page (or keep "Quoted after consultation").
- [x] Official Instagram confirmed by RK on 2026-12-06: @withlovedigitally (new site updated).
- [ ] Confirm whether old-site stats ("500+ Happy Clients", etc.) are verifiable; they are excluded until confirmed.
- [ ] Transparent logo file (PNG/SVG), optional.
- [ ] Legal review of privacy policy and terms for each market.

## Phase 6 — Email

- [ ] CRM "Schedule consultation" action → `consultation_confirmation` email.
- [ ] CRM "Send proposal follow-up" action (queues as awaiting approval).
- [ ] Unsubscribe handling for marketing emails (only needed once marketing emails exist).

## Phase 7 — Technical SEO

- [ ] Country keyword research plans (USA, UK, Australia, UAE, Canada) for the 8 keyword themes. Use Keyword Planner /
      free tools; record volumes only when taken from a tool, with date and source.
- [ ] Technical SEO audit dashboard in CRM (Search Console API, Lighthouse results stored in D1).
- [ ] Redirects: old `/#services`, `/#contact` anchors still work on the new homepage; add `_redirects` for any old paths.
- [ ] Run Lighthouse on the deployed site and record scores.
- [ ] Add OG image (1200×630) built from the official logo.

## Phase 8 — Content

- [ ] Content calendar, post ideas, captions, hashtags, creative briefs, blog drafts, video scripts in D1 + CRM UI.
- [ ] Approval workflow; manual publishing checklist (no auto-publish).
- [ ] YouTube and LinkedIn content plans; directory registration checklists (Clutch, GoodFirms, DesignRush, Sortlist, Bark).

## Phase 9 — Tracking and campaigns

- [ ] Google Ads campaign drafts (5 campaigns): keywords, negatives, ad copy, landing page mapping, UTM conventions.
- [ ] Meta Ads campaign drafts for international business owners.
- [ ] Optional: dedicated ad landing pages without main navigation.
- [ ] Do not launch or spend without RK's approval.

## Phase 10 — Onboarding and PM

- [ ] On conversion: client profile, project record, service/contract/access checklists, timeline, reporting schedule.
- [ ] Draft proposals, quotes, invoices, welcome emails, onboarding documents (approval required before sending).
- [ ] Projects, tasks, deadlines, assignments, comments, deliverables, recurring monthly tasks, completion reports.

## Phase 11 — Reporting

- [ ] Weekly report email (country, service, source, qualified) behind `automation.weekly_report`.
- [ ] Daily digest (new enquiries, follow-ups, pending tasks) behind `automation.daily_digest`.
- [ ] Monthly report from verified data only (GA4/Search Console APIs, recorded invoices).

## Phase 12 — Deploy

- [ ] `wrangler d1 create rk_crm`, put the ID in `worker/wrangler.toml`, run remote migrations.
- [ ] Set Worker secrets; deploy Worker; set `NEXT_PUBLIC_API_BASE`; deploy `web/` to Cloudflare Pages.
- [ ] Cloudflare Access on `/admin`.
- [ ] GitHub Actions: run worker tests + web build on pull requests.
- [ ] Switch DNS / retire the GitHub Pages workflow (only after RK approves).
- [ ] Document D1 backup routine (`wrangler d1 export` + CRM JSON backup).
