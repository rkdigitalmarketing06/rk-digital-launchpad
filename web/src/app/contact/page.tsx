import { PageHero, RemoteDisclosure } from "@/components/Blocks";
import EnquiryForm from "@/components/EnquiryForm";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({ title: "Contact Us", description: "Contact RK Digital Marketing by form, email, phone or WhatsApp. We reply within one business day (IST).", path: "/contact" });

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Contact RK Digital Marketing" intro="Send us a message using the form, or reach us directly by email, phone or WhatsApp." crumbs={[{ name: "Contact Us", path: "/contact" }]} />
      <section className="py-16">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="card"><h2 className="text-lg font-semibold">Email</h2><a className="text-primary" href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            <div className="card"><h2 className="text-lg font-semibold">Phone and WhatsApp</h2><a className="text-primary" href={SITE.phoneHref}>{SITE.phone}</a> · <a className="text-primary" href={SITE.whatsapp} target="_blank" rel="noopener">Open WhatsApp</a></div>
            <div className="card"><h2 className="text-lg font-semibold">Location</h2><p>{SITE.location}</p><p className="mt-1 text-sm text-body-muted">Business hours: Monday to Saturday, India Standard Time (UTC+5:30). We schedule calls to suit your time zone.</p></div>
            <RemoteDisclosure />
          </div>
          <EnquiryForm title="Send us a message" formName="contact" />
        </div>
      </section>
    </>
  );
}
