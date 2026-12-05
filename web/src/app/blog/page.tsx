import Link from "next/link";
import { CtaBand, PageHero, Section } from "@/components/Blocks";
import { pageMeta } from "@/lib/seo";
import { POSTS } from "@/content/blog";

export const metadata = pageMeta({ title: "Blog — Website, SEO and Social Media Guides", description: "Practical guides on websites, SEO, social media and advertising for small and growing businesses.", path: "/blog" });

export default function Blog() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Guides for growing your business online" intro="Practical, jargon-free articles on websites, SEO, social media and advertising." crumbs={[{ name: "Blog", path: "/blog" }]} />
      <Section title="Latest articles">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p) => (
            <li key={p.slug} className="card flex flex-col bg-white">
              <span className="text-xs font-semibold uppercase text-accent">{p.category}</span>
              <h2 className="mt-2 text-lg font-semibold"><Link href={`/blog/${p.slug}`} className="hover:text-primary">{p.title}</Link></h2>
              <p className="mt-2 flex-1 text-sm leading-6">{p.description}</p>
              <p className="mt-4 text-xs text-body-muted">{p.readMins} min read</p>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
