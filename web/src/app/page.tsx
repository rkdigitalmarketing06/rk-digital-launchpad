import Link from "next/link";
import { CardGrid, Checklist, CtaBand, Faqs, PortfolioNotice, Process, RemoteDisclosure, Section } from "@/components/Blocks";
import EnquiryForm from "@/components/EnquiryForm";
import JsonLd from "@/components/JsonLd";
import { SERVICES } from "@/content/services";
import { COUNTRIES } from "@/content/countries";
import { faqSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "RK Digital Marketing | Websites, SEO, Social Media & Meta Ads for International Businesses",
  description:
    "India-based digital marketing agency helping businesses in the USA, UK, Australia, UAE and Canada with websites, SEO, social media management and Meta Ads.",
  path: "/",
});

const faqs = [
  { q: "Where is RK Digital Marketing based?", a: "We are based in Tamil Nadu, India, and work remotely with businesses in the USA, UK, Australia, UAE and Canada." },
  { q: "How do we communicate?", a: "Email, WhatsApp and scheduled video calls, plus a shared project board so you can see progress at any time." },
  { q: "Do you guarantee results?", a: "No honest agency can guarantee rankings, leads or sales. We commit to an agreed scope, transparent reporting from your own accounts, and continuous improvement." },
  { q: "Who owns the accounts and assets?", a: "You do. Domains, hosting, ad accounts, analytics and social profiles stay in your name." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <section className="relative overflow-hidden bg-card">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full gradient-primary opacity-10 blur-3xl" aria-hidden="true" />
        <div className="container relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Remote digital marketing team · Based in India</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Grow your business online with <span className="gradient-text">websites, SEO and social media</span> that work together
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8">
              RK Digital Marketing helps small and growing businesses in the USA, UK, Australia, UAE and Canada attract and convert more customers online, with clear scope, honest reporting and a responsive team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/free-consultation" className="btn-primary">Book a free consultation</Link>
              <Link href="#services" className="btn-outline">Explore services</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-heading">
              <li>✓ You own every account</li><li>✓ Nothing goes live without approval</li><li>✓ Reports from your own data</li>
            </ul>
          </div>
          <div className="flex justify-center">
            <img src="/logo.jpeg" alt="RK Digital Marketing logo" width={450} height={410} className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl" fetchPriority="high" />
          </div>
        </div>
      </section>

      <Section id="services" eyebrow="Services" title="Everything you need to be found and chosen online" intro="Pick one service or combine several into a complete digital marketing plan.">
        <CardGrid items={SERVICES.map((s) => ({ title: s.name, text: s.metaDescription, href: `/${s.slug}` }))} />
      </Section>

      <Section id="countries" muted eyebrow="International" title="Built for businesses in five markets" intro="Each market has different customers, time zones and rules. Our country pages explain how we work with you.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {COUNTRIES.map((c) => (
            <li key={c.slug}>
              <Link href={`/${c.slug}`} className="card block h-full bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">{c.isoCode}</span>
                <span className="mt-1 block font-heading text-lg font-bold text-heading">{c.country}</span>
                <span className="mt-2 block text-sm text-primary">Digital marketing in {c.short} →</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 max-w-3xl"><RemoteDisclosure /></div>
      </Section>

      <Section title="Why work with RK Digital Marketing">
        <Checklist items={[
          "One team for websites, SEO, social media, creatives and Meta Ads, so your channels work together.",
          "Written scope and timelines before work starts.",
          "Every post, campaign, proposal and invoice approved by you first.",
          "Ad budgets paid directly by you to the platform, separate from our fees.",
          "Honest reporting from your own Google Analytics, Search Console and Ads Manager.",
          "Fast, accessible websites built with SEO foundations from day one.",
        ]} />
      </Section>

      <Section muted eyebrow="Process" title="How we work together">
        <Process steps={[
          { title: "Free consultation", text: "We learn about your business, customers and goals on a video call." },
          { title: "Proposal", text: "A written plan with scope, timeline and pricing for your approval." },
          { title: "Delivery", text: "Regular updates, previews and a shared project board." },
          { title: "Measure and grow", text: "Monthly reports and a list of next improvements." },
        ]} />
      </Section>

      <Section title="Portfolio and case studies"><PortfolioNotice /></Section>
      <Section muted title="Frequently asked questions"><Faqs faqs={faqs} /></Section>

      <section id="enquire" className="py-16">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Tell us what you want to achieve</h2>
            <p className="mt-3 leading-7">Fill in the form and we will reply within one business day (India Standard Time). Prefer to chat? Message us on WhatsApp.</p>
          </div>
          <EnquiryForm formName="home" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
