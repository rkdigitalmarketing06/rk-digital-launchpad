import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES, getService } from "@/content/services";
import { COUNTRIES, getCountry } from "@/content/countries";
import ServiceTemplate from "@/components/ServiceTemplate";
import CountryTemplate from "@/components/CountryTemplate";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...SERVICES.map((s) => ({ slug: s.slug })), ...COUNTRIES.map((c) => ({ slug: c.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (s) return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/${slug}` });
  const c = getCountry(slug);
  if (c) return pageMeta({ title: c.metaTitle, description: c.metaDescription, path: `/${slug}` });
  return {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (s) return <ServiceTemplate s={s} />;
  const c = getCountry(slug);
  if (c) return <CountryTemplate c={c} />;
  notFound();
}
