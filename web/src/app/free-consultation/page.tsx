import { Checklist, PageHero } from "@/components/Blocks";
import EnquiryForm from "@/components/EnquiryForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Free Consultation", description: "Book a free 30-minute consultation with RK Digital Marketing to review your website, SEO, social media or ads and get practical next steps.", path: "/free-consultation" });

export default function FreeConsultation() {
  return (
    <>
      <PageHero eyebrow="Free consultation" title="Book a free, no-obligation consultation" intro="A 30-minute video call to understand your goals and review your current website and marketing. You leave with practical next steps whether or not you work with us." crumbs={[{ name: "Free Consultation", path: "/free-consultation" }]} />
      <section className="py-16">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">What we cover</h2>
            <div className="mt-6">
              <Checklist items={["Your goals, customers and target countries", "A quick review of your website and search visibility", "Your social media and advertising setup", "Recommended priorities and a rough plan", "Next steps and how we could help"]} />
            </div>
            <p className="mt-6 text-sm text-body-muted">After the form, we will email you within one business day (IST) to agree a time that suits your time zone.</p>
          </div>
          <EnquiryForm title="Request your consultation" formName="consultation" />
        </div>
      </section>
    </>
  );
}
