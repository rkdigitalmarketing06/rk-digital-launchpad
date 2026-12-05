import Link from "next/link";
import { CardGrid, Checklist, CtaBand, Faqs, PageHero, PortfolioNotice, Process, RemoteDisclosure, Section } from "./Blocks";
import EnquiryForm from "./EnquiryForm";
import JsonLd from "./JsonLd";
import { faqSchema, serviceSchema } from "@/lib/seo";
import { getService, type Service } from "@/content/services";
import { COUNTRIES } from "@/content/countries";

export default function ServiceTemplate({ s }: { s: Service }) {
  const related = s.related.map(getService).filter(Boolean) as Service[];
  return (
    <>
      <JsonLd data={[serviceSchema({ name: s.name, description: s.metaDescription, path: `/${s.slug}` }), faqSchema(s.faqs)]} />
      <PageHero eyebrow={s.name} title={s.h1} intro={s.intro} crumbs={[{ name: s.name, path: `/${s.slug}` }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#enquire" className="btn-primary">Get a free consultation</a>
          <Link href="/pricing" className="btn-outline">See how pricing works</Link>
        </div>
      </PageHero>

      <Section title={s.problemsTitle}><Checklist items={s.problems} /></Section>
      <Section muted eyebrow="What we do" title={`${s.name} services`}><CardGrid items={s.offers} /></Section>
      <Section title="What you can expect"><Checklist items={s.benefits} /></Section>
      <Section muted eyebrow="How we work" title="Our process"><Process steps={s.process} /></Section>
      <Section title="Portfolio"><PortfolioNotice service={s.name} /></Section>
      <Section muted title="Frequently asked questions"><Faqs faqs={s.faqs} /></Section>

      <section id="enquire" className="scroll-mt-20 py-16">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Talk to us about {s.name.toLowerCase()}</h2>
            <p className="mt-3">Share a few details and we will reply within one business day with questions or a suggested next step.</p>
            <div className="mt-6"><RemoteDisclosure /></div>
            <h3 className="mt-8 font-semibold">Related services</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {related.map((r) => <li key={r.slug}><Link className="text-primary hover:underline" href={`/${r.slug}`}>{r.name}</Link></li>)}
            </ul>
            <h3 className="mt-6 font-semibold">Countries we serve</h3>
            <ul className="mt-2 flex flex-wrap gap-2 text-sm">
              {COUNTRIES.map((c) => <li key={c.slug}><Link className="rounded-full border border-border px-3 py-1 hover:border-primary hover:text-primary" href={`/${c.slug}`}>{c.short}</Link></li>)}
            </ul>
          </div>
          <EnquiryForm defaultService={s.formService} formName={`svc-${s.slug}`} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
