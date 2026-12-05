import Link from "next/link";
import { CardGrid, Checklist, CtaBand, Faqs, PageHero, Section } from "@/components/Blocks";
import JsonLd from "@/components/JsonLd";
import { faqSchema, pageMeta } from "@/lib/seo";
import { PRICING } from "@/content/pricing";

export const metadata = pageMeta({ title: "Pricing", description: "How RK Digital Marketing prices websites, SEO, social media and Meta Ads management: fixed-price projects and monthly plans, quoted after a free consultation.", path: "/pricing" });

const faqs = [
  { q: "Why don't you list fixed prices for everything?", a: "Scope varies a lot between businesses. A free consultation lets us quote accurately instead of padding a generic package." },
  { q: "Is ad spend included?", a: "No. Advertising budgets are paid by you directly to Meta or Google and are always separate from our service charges." },
  { q: "Which currencies do you accept?", a: "We quote in USD by default and can quote in GBP, AUD, AED or CAD on request." },
  { q: "Are there long contracts?", a: "Monthly services run on a rolling basis with a notice period stated in the proposal. Projects are priced per milestone." },
];

export default function Pricing() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero eyebrow="Pricing" title="Clear pricing, quoted for your scope" intro="We price work as fixed-price projects or monthly plans. After a free consultation you receive a written proposal with the exact scope and price, and nothing starts until you approve it." crumbs={[{ name: "Pricing", path: "/pricing" }]} />
      <Section title="How we price">
        <ul className="grid gap-6 md:grid-cols-3">
          {PRICING.map((p) => (
            <li key={p.name} className="card flex flex-col bg-white">
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-body-muted">{p.bestFor}</p>
              <p className="mt-4 font-heading text-2xl font-extrabold text-primary">{p.price}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm">{p.includes.map((i) => <li key={i}>✓ {i}</li>)}</ul>
              <Link href="/free-consultation" className="btn-primary mt-6">Get a quote</Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section muted title="Always included">
        <Checklist items={["Written scope and timeline", "Your approval before anything is published, launched or sent", "Accounts and assets in your name", "Reporting from your own analytics and ad accounts"]} />
      </Section>
      <Section title="Services you can combine">
        <CardGrid cols={4} items={[
          { title: "Website Development", text: "Static, dynamic and ecommerce sites.", href: "/website-development" },
          { title: "SEO", text: "Technical, on-page and off-page SEO.", href: "/seo-services" },
          { title: "Social Media", text: "Content, creatives and Reels.", href: "/social-media-management" },
          { title: "Meta Ads", text: "Facebook and Instagram campaigns.", href: "/meta-ads-management" },
        ]} />
      </Section>
      <Section muted title="Pricing questions"><Faqs faqs={faqs} /></Section>
      <CtaBand />
    </>
  );
}
