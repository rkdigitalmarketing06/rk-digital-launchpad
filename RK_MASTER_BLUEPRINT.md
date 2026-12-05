# RK Digital Marketing — Master Blueprint

> Source of truth for all development. Supplied by RK on 2026-12-05. Read this before any work,
> then read `PROJECT_STATUS.md` and continue from the last incomplete task.
> The text below is RK's blueprint, reformatted as Markdown without changing requirements.

## 1. Role

Act as Senior Full-Stack Developer, Software Architect, Digital Marketing Strategist, Technical SEO
Specialist, International Lead Generation Specialist, CRM Developer, Marketing Automation Engineer and
Conversion Rate Optimisation Specialist.

Build a complete international client acquisition and digital agency management platform for RK Digital
Marketing. Do not just give suggestions, plans or sample code. Inspect the existing project, develop actual
working features, test them and document the results. Work independently using the requirements below.

## 2. Business facts

| Item | Value |
|---|---|
| Agency name | RK Digital Marketing |
| Location | India |
| Contact | +91 9952060354 |
| Email | RKdigitalmarketing06@gmail.com |
| Instagram | RK Digitalmarketing |
| Target countries | USA, UK, Australia, UAE, Canada |

**Services:** Website Design and Development; Static Websites; Dynamic Websites; Ecommerce Websites;
Search Engine Optimization; Technical SEO; On-page SEO; Off-page SEO; Social Media Management; Social Media
Creative Designing; Reels and Video Editing; Facebook and Instagram Ads; Meta Ads Management; Lead Generation.

**Primary goal:** Generate international business enquiries and convert them into recurring digital
marketing clients.

## 3. Brand rules

- RK already has an established brand identity. Use the exact existing brand colours (found in the existing
  project — see `TECHNICAL_NOTES.md` → Brand). Do not invent new colours.
- Do not independently redesign the official logo (`public/logo.jpeg`).
- Maintain brand consistency across website, landing pages, admin dashboard, CRM, forms, reports, email
  templates, proposals and client onboarding documents.
- If original brand assets cannot be located, ask RK instead of guessing.

## 4. Inbound workflow

International customer → discovers RK (Google / SEO / Google Ads / Meta / LinkedIn / YouTube /
directories) → RK website → checks services / portfolio / pricing → submits enquiry → automatic lead
capture → CRM database → automatic email notification → lead qualification → consultation → proposal →
client conversion → project management → monthly recurring revenue.

The main goal is to make international customers discover and contact RK rather than depending entirely
on manual prospecting. Use free, open-source and self-hosted technologies wherever practical.

## 5. Preferred stack

Frontend Next.js + TypeScript · UI Tailwind CSS · Backend Cloudflare Workers · Database Cloudflare D1 ·
File storage Cloudflare R2 free allowance · Hosting Cloudflare Pages / Workers · Version control GitHub ·
SEO Google Search Console · Analytics GA4 · Audit Lighthouse · Email Resend free allowance · Automation
Cloudflare Workers Cron Triggers · Image editing GIMP · Video DaVinci Resolve Free · Design Canva Free ·
Keyword research Google Keyword Planner and free tools.

## 6. Cost rules

- No unnecessary paid dependencies; no subscriptions without approval; prefer native platform features.
- Do not assume free services are unlimited; check current free-tier limits; identify infrastructure costs
  before deployment.
- Do not purchase domains, hosting or services without approval.
- Do not require paid AI APIs for core functionality. The app must work without an external AI API; where AI
  is unavailable, provide editable templates and manual workflows.

## 7. Website

Pages: Homepage, About Us, Website Development, Static Website Development, Dynamic Website Development,
Ecommerce Development, SEO Services, Technical SEO, Social Media Management, Creative Designing, Meta Ads
Management, Lead Generation, Portfolio, Case Studies, Pricing, Blog, Contact Us, Free Consultation, Privacy
Policy, Terms and Conditions.

Requirements: premium international agency look; fully responsive; mobile navigation; fast loading;
professional typography; proper internal links; clear service descriptions; strong CTAs; contact forms;
portfolio presentation; client trust elements; accessible design.

**Use genuine portfolio materials only. Do not create fake client testimonials or false achievements.**

Country landing pages: `/usa-digital-marketing`, `/uk-digital-marketing`, `/australia-digital-marketing`,
`/uae-digital-marketing`, `/canada-digital-marketing`.

Service landing pages: `/website-development`, `/seo-services`, `/social-media-management`,
`/meta-ads-management`, `/ecommerce-development`.

Each landing page: specific introduction, business problems, services offered, benefits, work process,
portfolio, FAQs, enquiry form, consultation CTA. Unique, useful content — no thin duplicates. Clearly
disclose that RK is based in India and serves international clients remotely.

## 8. Technical SEO

Unique titles; meta descriptions; canonical URLs; XML sitemap; robots.txt; structured data (Organization,
Service where appropriate, Breadcrumb); Open Graph; image alt; internal linking; mobile; Core Web Vitals;
proper redirects; 404 page; indexing support. Country-wise keyword research plans for: digital marketing
agency, website development agency, SEO agency, affordable SEO services, social media management, Meta Ads
management, ecommerce development, lead generation agency. **Do not invent keyword volumes, rankings or
traffic estimates.** Prepare Search Console and GA4 integration. Create a technical SEO audit dashboard.

## 9. Discovery channels (no cold outreach)

A. Google organic (country/service pages, blog, internal links, Search Console monitoring).
B. Content marketing (educational articles, guides, website improvement, SEO tutorials, social tips).
C. YouTube (video ideas, descriptions, titles, keywords, website CTA links).
D. LinkedIn (agency content calendar, education posts, case study posts, service announcements).
E. Directories — registration checklists for Clutch, GoodFirms, DesignRush, Sortlist, Bark. No fake
   reviews or credentials.
F. Referral marketing — tracking module: partner name, referred client, referral date, commission
   agreement, conversion status.

## 10. Paid campaigns (prepare only — never launch or spend without approval)

Google Ads: USA Website Development; USA SEO Services; UK Digital Marketing; Australia Website Development;
UAE Meta Ads Management — keyword lists, structures, negatives, ad copy drafts, landing pages, conversion
tracking, UTM tracking.

Meta Ads: Meta Pixel, conversion tracking, landing pages, enquiry forms, thank-you pages, campaign
attribution. No guaranteed leads/sales promises. Keep ad budgets separate from RK service charges.

## 11. Lead forms

Fields: full name, business email, company name, country, website URL, industry, service required, monthly
budget, project description, preferred contact method.
Service options: Website Development, SEO, Social Media Management, Creative Designing, Meta Ads, Ecommerce
Development, Complete Digital Marketing.

After submission: validate → detect spam → store in D1 → generate enquiry ID → identify country →
categorise service → calculate priority → record source and UTM → notify RK → send acknowledgement if
configured → show in CRM. **Never lose an enquiry because email fails; storage is independent of email.**

## 12. CRM

Dashboard: total enquiries, new, qualified, contacted, consultation scheduled, proposal sent, converted,
lost. Features: lead profile, contact info, country, service interest, budget, source, enquiry date,
follow-up date, notes, priority, status updates, search, filters, CSV export. Client records after
conversion. Role-based admin access where necessary.

## 13. Email

Templates: enquiry acknowledgement, admin notification, consultation confirmation, follow-up reminder,
proposal follow-up, client onboarding, payment reminder, monthly report notification. Respect consent and
anti-spam law; no unsolicited bulk email. If credentials are missing, keep enquiries saved and show pending
notifications in the dashboard.

## 14. Content management

Monthly calendar, social post ideas, caption drafts, hashtag suggestions, creative briefs, blog topics,
blog drafts, video scripts, scheduling queue, approval workflow. Official APIs only; no scraping; never
auto-publish without admin approval; manual publishing workflow when no free integration exists.

## 15. Onboarding and project management

On conversion auto-create: client profile, project record, service checklist, contract checklist, website /
SEO / social / Meta Ads access checklists, project timeline, monthly reporting schedule. Draft proposals,
quotes, invoices, welcome emails, onboarding docs. **Admin approval mandatory before sending financial
documents or agreements.**

PM: client projects, assigned tasks, deadlines, status, team assignments, comments, deliverables, monthly
recurring tasks, completion reports. Categories: Website, SEO, Social Media, Meta Ads, Ecommerce.

## 16. Reporting (verified data only)

Daily: new enquiries, follow-ups due, pending tasks. Weekly: country-wise, service-wise, sources, qualified.
Monthly: visitors, search performance, conversions, campaign performance, project status, revenue from
recorded invoices. **Never fabricate statistics.**

## 17. Security

Secure auth, protected admin routes, server-side validation, rate limiting, spam protection, environment
variables, DB access controls, error logging, export/backup procedures, secure API handling. Never store
client passwords or OTPs. Never expose credentials.

## 18. Automation and approvals

Automate routine operations, with admin approval required for: publishing content, launching ads, spending
money, sending proposals, sending invoices, signing agreements, changing client access, deleting client
records. Provide automation ON/OFF switches. Log every important automation action.

## 19. Phases (complete and test each before moving on)

1. Inspect repository, brand assets and technology.
2. Website and service pages.
3. International landing pages.
4. Enquiry forms and database.
5. CRM and admin dashboard.
6. Automated email notifications.
7. Technical SEO.
8. Content planning and automation.
9. Google and Meta tracking.
10. Client onboarding and project management.
11. Automated reporting.
12. Test, secure and prepare deployment.

## 20. Working rules

Maintain `RK_MASTER_BLUEPRINT.md`, `PROJECT_STATUS.md`, `TECHNICAL_NOTES.md`, `TODO.md`, `.env.example`.

1. Read the master blueprint before development. 2. Read PROJECT_STATUS.md before every session.
3. Continue from the last incomplete task. 4. Don't repeatedly explain the project. 5. Don't ask questions
already answered here. 6. Inspect only relevant files. 7. Don't print whole source files unless necessary.
8. Use reusable components. 9. Avoid unnecessary dependencies. 10. Batch related changes. 11. Run focused
tests. 12. Record completed features. 13. Record errors and solutions. 14. Update the next task.
15. Never rewrite completed modules without a technical reason.

End-of-session report: completed work, files modified, tests passed, errors remaining, missing
credentials, exact next task.

Before adding any external service: check for a free alternative, check if an existing integration can do
it, check free-tier limits, identify future charges, ask approval before paid services.
