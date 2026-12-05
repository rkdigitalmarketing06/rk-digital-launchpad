import type { Metadata } from "next";
import { SITE } from "./site";

export function pageMeta(opts: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const url = `${SITE.url}${opts.path === "/" ? "" : opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url || SITE.url },
    robots: opts.noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: url || SITE.url,
      siteName: SITE.name,
      type: "website",
      images: [{ url: `${SITE.url}/logo.jpeg`, width: 450, height: 410, alt: "RK Digital Marketing logo" }],
    },
    twitter: { card: "summary", title: opts.title, description: opts.description, images: [`${SITE.url}/logo.jpeg`] },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/logo.jpeg`,
    image: `${SITE.url}/logo.jpeg`,
    email: SITE.email,
    telephone: SITE.phone,
    address: { "@type": "PostalAddress", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    areaServed: ["US", "GB", "AU", "AE", "CA", "IN"].map((c) => ({ "@type": "Country", name: c })),
    sameAs: [SITE.instagram, SITE.facebook],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; areaServed?: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: `${SITE.url}${opts.path}`,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: (opts.areaServed || ["United States", "United Kingdom", "Australia", "United Arab Emirates", "Canada"]).map(
      (name) => ({ "@type": "Country", name }),
    ),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
