import { CardGrid, CtaBand, PageHero, RemoteDisclosure, Section } from "@/components/Blocks";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "About RK Digital Marketing", description: "Who we are, how we work and what we believe: an India-based digital marketing team serving international clients remotely.", path: "/about" });

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="A remote digital marketing team that treats your business like our own" intro="RK Digital Marketing is a digital agency based in Tamil Nadu, India. We help businesses build websites, grow search visibility and run consistent social media and advertising, for clients at home and abroad." crumbs={[{ name: "About Us", path: "/about" }]} />
      <Section title="How we work">
        <CardGrid items={[
          { title: "Clarity first", text: "Every engagement starts with a written scope, timeline and price, so you know exactly what you are getting." },
          { title: "You stay in control", text: "Posts, campaigns, proposals and invoices are approved by you before anything is published or sent." },
          { title: "Honest reporting", text: "We report from your own analytics and ad accounts. We never inflate numbers or buy engagement." },
          { title: "Ownership", text: "Domains, hosting, ad accounts, analytics and social profiles stay in your name." },
          { title: "Ethical marketing", text: "White-hat SEO, consent-based email and no fake reviews or testimonials." },
          { title: "Remote by design", text: "Shared project boards, written updates and scheduled video calls across time zones." },
        ]} />
      </Section>
      <Section muted title="Where we are"><div className="max-w-3xl"><RemoteDisclosure /></div></Section>
      <CtaBand />
    </>
  );
}
