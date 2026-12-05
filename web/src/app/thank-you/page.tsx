import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({ title: "Thank you", description: "Thank you for contacting RK Digital Marketing.", path: "/thank-you", noindex: true });

export default function ThankYou() {
  return (
    <section className="py-24">
      <div className="container max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold">Thank you</h1>
        <p className="mt-4 text-lg">We have received your enquiry and will reply within one business day (India Standard Time).</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-outline">Back to home</Link>
          <a href={SITE.whatsapp} className="btn-primary" target="_blank" rel="noopener">Message us on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
