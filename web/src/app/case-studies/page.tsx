import Link from "next/link";
import { CtaBand, PageHero, Section } from "@/components/Blocks";
import { pageMeta } from "@/lib/seo";
import { CASE_STUDIES } from "@/content/portfolio";

export const metadata = pageMeta({ title: "Case Studies", description: "Verified case studies from RK Digital Marketing clients, published with permission.", path: "/case-studies" });

export default function CaseStudies() {
  return (
    <>
      <PageHero eyebrow="Case studies" title="Case studies" intro="Each case study is written with the client's permission, using data from their own analytics or ad accounts." crumbs={[{ name: "Case Studies", path: "/case-studies" }]} />
      <Section title={CASE_STUDIES.length ? "Client stories" : "Case studies coming soon"}>
        {CASE_STUDIES.length ? (
          <ul className="grid gap-6 md:grid-cols-2">
            {CASE_STUDIES.map((c) => (
              <li key={c.slug} className="card bg-white">
                <span className="text-xs font-semibold uppercase text-accent">{c.service} · {c.country}</span>
                <h3 className="mt-1 text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm"><strong>Challenge:</strong> {c.challenge}</p>
                <p className="mt-1 text-sm"><strong>What we did:</strong> {c.work}</p>
                <p className="mt-1 text-sm"><strong>Outcome:</strong> {c.outcome}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="card max-w-3xl">
            <p className="leading-7">We are documenting results with our clients&apos; approval and will publish verified case studies here. If you would like to speak with a past client as a reference, ask us during your consultation.</p>
            <Link href="/free-consultation" className="btn-primary mt-5">Book a free consultation</Link>
          </div>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
