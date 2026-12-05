import { CardGrid, Checklist, CtaBand, Faqs, PageHero, PortfolioNotice, Process, RemoteDisclosure, Section } from "./Blocks";
import EnquiryForm from "./EnquiryForm";
import JsonLd from "./JsonLd";
import { faqSchema, serviceSchema } from "@/lib/seo";
import type { Country } from "@/content/countries";

export default function CountryTemplate({ c }: { c: Country }) {
  return (
    <>
      <JsonLd data={[serviceSchema({ name: `Digital marketing services in ${c.country}`, description: c.metaDescription, path: `/${c.slug}`, areaServed: [c.country] }), faqSchema(c.faqs)]} />
      <PageHero eyebrow={`Serving ${c.country}`} title={c.h1} intro={c.intro} crumbs={[{ name: `${c.short} digital marketing`, path: `/${c.slug}` }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#enquire" className="btn-primary">Book a free consultation</a>
        </div>
        <div className="mt-8 max-w-3xl"><RemoteDisclosure /></div>
      </PageHero>
      <Section title={`Challenges we help ${c.short} businesses solve`}><Checklist items={c.problems} /></Section>
      <Section muted eyebrow="Services" title={`Services for ${c.short} businesses`}><CardGrid items={c.services} /></Section>
      <Section title={`Why ${c.short} businesses work with a remote team`}><Checklist items={c.benefits} /></Section>
      <Section muted title="Time zones and communication">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card bg-white"><h3 className="font-semibold">Working hours</h3><p className="mt-2 text-sm leading-6">{c.workingHours}</p></div>
          <div className="card bg-white"><h3 className="font-semibold">Privacy and email rules</h3><p className="mt-2 text-sm leading-6">{c.compliance}</p></div>
        </div>
      </Section>
      <Section eyebrow="How we work" title="Our process"><Process steps={c.process} /></Section>
      <Section muted title="Portfolio"><PortfolioNotice /></Section>
      <Section title="Frequently asked questions"><Faqs faqs={c.faqs} /></Section>
      <section id="enquire" className="scroll-mt-20 bg-card py-16">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Start with a free consultation</h2>
            <p className="mt-3">Tell us about your business and goals. We will review your current website and channels and reply within one business day (India time) with practical next steps.</p>
            <p className="mt-4 text-sm text-body-muted">We do not promise guaranteed rankings, leads or sales. We do promise clear scope, honest reporting and steady work.</p>
          </div>
          <EnquiryForm defaultCountry={c.formCountry} formName={`ctry-${c.isoCode.toLowerCase()}`} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
