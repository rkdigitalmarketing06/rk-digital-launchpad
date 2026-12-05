import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb" className="text-xs text-body-muted">
        <ol className="flex flex-wrap gap-1">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === all.length - 1 ? <span aria-current="page">{it.name}</span> : <Link href={it.path} className="hover:text-primary">{it.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export function PageHero({ eyebrow, title, intro, crumbs, children }: { eyebrow?: string; title: string; intro: string; crumbs: { name: string; path: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-card">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full gradient-primary opacity-10 blur-3xl" aria-hidden="true" />
      <div className="container relative py-14 sm:py-20">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <span className="eyebrow mt-6">{eyebrow}</span>}
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-body">{intro}</p>
        {children}
      </div>
    </section>
  );
}

export function Section({ id, eyebrow, title, intro, children, muted }: { id?: string; eyebrow?: string; title: string; intro?: string; children: React.ReactNode; muted?: boolean }) {
  return (
    <section id={id} className={muted ? "bg-card py-16 sm:py-20" : "py-16 sm:py-20"}>
      <div className="container">
        <div className="mb-10 max-w-2xl">
          {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          {intro && <p className="mt-3 text-body">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function CardGrid({ items, cols = 3 }: { items: { title: string; text: string; href?: string }[]; cols?: 2 | 3 | 4 }) {
  const c = cols === 2 ? "md:grid-cols-2" : cols === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <ul className={`grid gap-5 ${c}`}>
      {items.map((it) => (
        <li key={it.title} className="card h-full">
          <h3 className="text-lg font-semibold">{it.href ? <Link href={it.href} className="hover:text-primary">{it.title}</Link> : it.title}</h3>
          <p className="mt-2 text-sm leading-6">{it.text}</p>
          {it.href && <Link href={it.href} className="mt-3 inline-block text-sm font-semibold text-primary" aria-label={`Learn more about ${it.title}`}>Learn more →</Link>}
        </li>
      ))}
    </ul>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-border/60">
          <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full gradient-primary text-[11px] font-bold text-white" aria-hidden="true">✓</span>
          <span className="text-sm leading-6">{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Process({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="card">
          <span className="gradient-text font-heading text-3xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-2 font-semibold">{s.title}</h3>
          <p className="mt-1 text-sm leading-6">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faqs({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-heading">
            {f.q}
            <span className="text-primary transition group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="mt-3 text-sm leading-6">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PortfolioNotice({ service }: { service?: string }) {
  return (
    <div className="card flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h3 className="text-lg font-semibold">Work samples{service ? ` for ${service}` : ""}</h3>
        <p className="mt-1 max-w-2xl text-sm leading-6">
          We only publish projects that clients have approved for sharing. Our public portfolio is being updated. Ask us for
          relevant samples during your free consultation and we will share work that matches your industry.
        </p>
      </div>
      <Link href="/portfolio" className="btn-outline">View portfolio</Link>
    </div>
  );
}

export function RemoteDisclosure() {
  return (
    <p className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm leading-6 text-heading">
      <strong>Where we are:</strong> {SITE.remoteNote}
    </p>
  );
}

export function CtaBand({ title = "Tell us about your business", text = "Book a free, no-obligation consultation. We will review your current website and marketing and suggest practical next steps.", }: { title?: string; text?: string }) {
  return (
    <section className="py-16">
      <div className="container">
        <div className="gradient-primary rounded-3xl px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold !text-white sm:text-3xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">{text}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/free-consultation" className="btn bg-white text-primary hover:bg-white/90">Book a free consultation</Link>
            <a href={SITE.whatsapp} className="btn border-2 border-white text-white hover:bg-white/10" rel="noopener" target="_blank">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
