import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs, CtaBand } from "@/components/Blocks";
import JsonLd from "@/components/JsonLd";
import { POSTS, getPost, type Block } from "@/content/blog";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  return p ? pageMeta({ title: p.title, description: p.description, path: `/blog/${slug}` }) : {};
}

function render(b: Block, i: number) {
  if ("h2" in b) return <h2 key={i}>{b.h2}</h2>;
  if ("h3" in b) return <h3 key={i}>{b.h3}</h3>;
  if ("ul" in b) return <ul key={i}>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>;
  return <p key={i}>{b.p}</p>;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, author: { "@type": "Organization", name: SITE.name }, publisher: { "@id": `${SITE.url}/#organization` }, mainEntityOfPage: `${SITE.url}/blog/${p.slug}` }} />
      <article className="container max-w-3xl py-12">
        <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]} />
        <span className="eyebrow mt-6">{p.category}</span>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{p.title}</h1>
        <p className="mt-3 text-sm text-body-muted">Published {new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {p.readMins} min read</p>
        <div className="prose-rk mt-8">{p.body.map(render)}</div>
        <p className="mt-10"><Link href="/blog" className="text-primary">← All articles</Link></p>
      </article>
      <CtaBand />
    </>
  );
}
