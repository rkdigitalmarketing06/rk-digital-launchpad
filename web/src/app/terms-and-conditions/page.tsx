import { PageHero } from "@/components/Blocks";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({ title: "Terms and Conditions", description: "Terms for using the RK Digital Marketing website and services.", path: "/terms-and-conditions" });

export default function Terms() {
  return (
    <>
      <PageHero title="Terms and Conditions" intro="Last updated: 5 December 2026" crumbs={[{ name: "Terms and Conditions", path: "/terms-and-conditions" }]} />
      <article className="container prose-rk max-w-3xl py-12">
        <h2>1. About these terms</h2>
        <p>These terms govern your use of this website. Services are provided under a separate written proposal or agreement, which takes priority over these terms if they conflict.</p>
        <h2>2. Proposals and payment</h2>
        <p>Scope, deliverables, timelines, prices, currency and payment terms are set out in each written proposal. Work begins after you approve the proposal and any agreed deposit is paid.</p>
        <h2>3. Third-party costs</h2>
        <p>Domains, hosting, platform subscriptions, plugins, stock assets and advertising budgets are paid by you directly to the provider unless agreed otherwise in writing. Advertising budgets are always separate from our service charges.</p>
        <h2>4. No guarantees</h2>
        <p>We do not guarantee search rankings, traffic, leads, sales or advertising results, because they depend on factors outside our control. We commit to performing the agreed work with reasonable skill and care.</p>
        <h2>5. Approvals</h2>
        <p>We will not publish content, launch advertising or spend your budget without your approval.</p>
        <h2>6. Ownership</h2>
        <p>On full payment, you own the final deliverables created specifically for you. Accounts such as domains, analytics, ad accounts and social profiles remain in your name. We may keep a copy of work for our records and, with your permission only, show it in our portfolio.</p>
        <h2>7. Confidentiality and access</h2>
        <p>We keep your information confidential. Please grant access through user or partner roles on each platform; never share passwords or one-time codes with us.</p>
        <h2>8. Website content</h2>
        <p>Content on this website is for general information and may change without notice.</p>
        <h2>9. Liability</h2>
        <p>To the extent permitted by law, our total liability for any engagement is limited to the fees paid for that engagement in the previous three months.</p>
        <h2>10. Governing law</h2>
        <p>Unless a proposal says otherwise, these terms are governed by the laws of India.</p>
        <h2>11. Contact</h2>
        <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone}.</p>
        <p className="text-sm text-body-muted">This document is a general template and should be reviewed by a qualified adviser.</p>
      </article>
    </>
  );
}
