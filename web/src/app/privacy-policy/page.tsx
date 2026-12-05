import { PageHero } from "@/components/Blocks";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({ title: "Privacy Policy", description: "How RK Digital Marketing collects, uses and protects personal information.", path: "/privacy-policy" });
const UPDATED = "5 December 2026";

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" intro={`Last updated: ${UPDATED}`} crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]} />
      <article className="container prose-rk max-w-3xl py-12">
        <p>This policy explains how RK Digital Marketing (&quot;we&quot;, &quot;us&quot;), based in Tamil Nadu, India, handles personal information collected through this website.</p>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Enquiry details</strong> you submit: name, business email, company, country, website, industry, service, budget range, project description, preferred contact method and optional phone number.</li>
          <li><strong>Attribution data</strong>: the page you submitted from, referring website and campaign parameters (such as utm_source), so we know which channels work.</li>
          <li><strong>Technical data</strong>: your approximate country from our hosting provider and a one-way hashed form of your IP address used to prevent spam and abuse.</li>
          <li><strong>Analytics and advertising cookies</strong> (Google Analytics 4, Meta Pixel) only if you accept them in the cookie banner.</li>
        </ul>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry and provide services you request.</li>
          <li>To send an acknowledgement and follow-up messages about your enquiry.</li>
          <li>To send marketing emails only if you opted in. You can unsubscribe at any time.</li>
          <li>To measure and improve our website and campaigns.</li>
        </ul>
        <h2>Legal bases</h2>
        <p>Where laws such as the UK GDPR apply, we rely on your consent (marketing, cookies), steps taken at your request before a contract (enquiries), and our legitimate interest in preventing spam.</p>
        <h2>Sharing</h2>
        <p>We do not sell personal information. We use service providers to host the website and database (Cloudflare), send email (Resend) and measure analytics (Google, Meta, only with consent). They process data on our behalf.</p>
        <h2>International transfers</h2>
        <p>We are based in India and our providers may process data in other countries. We use reputable providers with appropriate safeguards.</p>
        <h2>Retention</h2>
        <p>Enquiries that do not become clients are kept for up to 24 months and then deleted or anonymised. Client records are kept as long as needed for the contract and legal obligations.</p>
        <h2>Your rights</h2>
        <p>Depending on where you live, you may request access, correction, deletion or a copy of your data, and object to or withdraw consent for processing. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        <h2>Security</h2>
        <p>We use HTTPS, access controls, rate limiting and restricted admin access. We never ask for or store your passwords or one-time passcodes.</p>
        <h2>Contact</h2>
        <p>RK Digital Marketing, {SITE.location}. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, phone {SITE.phone}.</p>
        <p className="text-sm text-body-muted">This policy is a general template and should be reviewed by a qualified adviser for your obligations in each market.</p>
      </article>
    </>
  );
}
