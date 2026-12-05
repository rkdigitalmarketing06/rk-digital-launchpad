-- RK CRM core schema (Phase 4–5)
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,                 -- enquiry ID, e.g. RK-20261205-7KQ3
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT NOT NULL,
  country TEXT NOT NULL,               -- normalised country name
  country_code TEXT,                   -- ISO code derived from form
  ip_country TEXT,                     -- CF-IPCountry header
  website TEXT,
  industry TEXT,
  service TEXT NOT NULL,
  service_category TEXT NOT NULL,      -- website | seo | social | creative | meta_ads | ecommerce | full
  budget TEXT NOT NULL,
  description TEXT NOT NULL,
  contact_method TEXT NOT NULL,
  consent INTEGER NOT NULL DEFAULT 0,
  marketing_consent INTEGER NOT NULL DEFAULT 0,
  priority TEXT NOT NULL,              -- hot | warm | cold
  priority_score INTEGER NOT NULL,
  spam_score INTEGER NOT NULL DEFAULT 0,
  is_spam INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'new',  -- new | qualified | contacted | consultation | proposal | converted | lost
  source TEXT,                         -- google_ads | meta_ads | organic_search | social | referral | direct | email | paid_other | other
  utm_source TEXT, utm_medium TEXT, utm_campaign TEXT, utm_term TEXT, utm_content TEXT,
  gclid TEXT, fbclid TEXT,
  referrer TEXT,
  landing_page TEXT,
  page_url TEXT,
  form_name TEXT,
  first_touch TEXT,                    -- JSON
  ip_hash TEXT,
  user_agent TEXT,
  follow_up_at TEXT,
  assigned_to TEXT,
  lost_reason TEXT,
  client_id TEXT
);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_country ON leads(country);
CREATE INDEX IF NOT EXISTS idx_leads_follow ON leads(follow_up_at);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);

CREATE TABLE IF NOT EXISTS lead_notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT NOT NULL REFERENCES leads(id),
  created_at TEXT NOT NULL,
  author TEXT NOT NULL,
  body TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_notes_lead ON lead_notes(lead_id);

CREATE TABLE IF NOT EXISTS lead_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT NOT NULL REFERENCES leads(id),
  created_at TEXT NOT NULL,
  actor TEXT NOT NULL,
  type TEXT NOT NULL,                  -- created | status | priority | follow_up | assigned
  from_value TEXT,
  to_value TEXT
);
CREATE INDEX IF NOT EXISTS idx_events_lead ON lead_events(lead_id);

-- Outbound email queue. Rows are written right after the lead, so email never blocks storage.
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  lead_id TEXT,
  template TEXT NOT NULL,
  to_email TEXT NOT NULL,
  subject TEXT NOT NULL,
  payload TEXT,                        -- JSON for rendering
  status TEXT NOT NULL DEFAULT 'pending', -- pending | sent | failed | skipped | awaiting_approval
  attempts INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,
  provider_id TEXT,
  sent_at TEXT,
  requires_approval INTEGER NOT NULL DEFAULT 0,
  approved_by TEXT
);
CREATE INDEX IF NOT EXISTS idx_notif_status ON notifications(status);

CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'viewer',  -- owner | manager | viewer
  password_hash TEXT NOT NULL,          -- pbkdf2$<iterations>$<salt b64>$<hash b64>
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  last_login_at TEXT
);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  updated_by TEXT
);
INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES
  ('automation.admin_notification', 'on', '2026-12-05T00:00:00Z'),
  ('automation.customer_acknowledgement', 'on', '2026-12-05T00:00:00Z'),
  ('automation.daily_digest', 'on', '2026-12-05T00:00:00Z'),
  ('automation.weekly_report', 'on', '2026-12-05T00:00:00Z'),
  ('automation.follow_up_reminders', 'on', '2026-12-05T00:00:00Z'),
  ('automation.client_onboarding', 'on', '2026-12-05T00:00:00Z');

CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  actor TEXT NOT NULL,                  -- admin email, 'system', 'cron', 'public'
  action TEXT NOT NULL,
  entity TEXT,
  entity_id TEXT,
  detail TEXT
);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_log(created_at);

CREATE TABLE IF NOT EXISTS referrals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  partner_name TEXT NOT NULL,
  partner_email TEXT,
  referred_client TEXT NOT NULL,
  lead_id TEXT,
  referral_date TEXT NOT NULL,
  commission_agreement TEXT,
  conversion_status TEXT NOT NULL DEFAULT 'pending', -- pending | converted | lost | paid
  notes TEXT
);

CREATE TABLE IF NOT EXISTS clients (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  lead_id TEXT,
  company TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT,
  website TEXT,
  services TEXT,                        -- JSON array of categories
  status TEXT NOT NULL DEFAULT 'onboarding' -- onboarding | active | paused | ended
);
