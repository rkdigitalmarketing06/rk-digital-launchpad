import Link from "next/link";
import { CtaBand, PageHero, Section } from "@/components/Blocks";
import { pageMeta } from "@/lib/seo";
import { PORTFOLIO } from "@/content/portfolio";

export const metadata = pageMeta({ title: "Portfolio", description: "Selected website, SEO, social media and advertising work by RK Digital Marketing, published with client permission.", path: "/portfolio" });

export default function Portfolio() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Our work" intro="We publish only projects our clients have approved for sharing, described accurately." crumbs={[{ name: "Portfolio", path: "/portfolio" }]} />
      <Section title={PORTFOLIO.length ? "Selected projects" : "Portfolio update in progress"}>
        {PORTFOLIO.length ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO.map((p) => (
              <li key={p.title} className="card bg-white">
                {p.image && <img src={p.image} alt={p.imageAlt} className="mb-4 aspect-video w-full rounded-xl object-cover" loading="lazy" />}
                <span className="text-xs font-semibold uppercase text-accent">{p.category}</span>
                <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-6">{p.summary}</p>
                {p.url && <a href={p.url} className="mt-3 inline-block text-sm font-semibold text-primary" target="_blank" rel="noopener">Visit site →</a>}
              </li>
            ))}
          </ul>
        ) : (
          <div className="card max-w-3xl">
            <p className="leading-7">We are preparing our public portfolio with client permission. In the meantime, we are happy to share relevant work samples privately during a free consultation.</p>
            <Link href="/free-consultation" className="btn-primary mt-5">Request work samples</Link>
          </div>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
