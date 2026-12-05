import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/content/services";
import { COUNTRIES } from "@/content/countries";
import { POSTS } from "@/content/blog";

export const dynamic = "force-static";

export const STATIC_PATHS = ["/", "/about", "/portfolio", "/case-studies", "/pricing", "/blog", "/contact", "/free-consultation", "/privacy-policy", "/terms-and-conditions"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (p: string) => `${SITE.url}${p === "/" ? "" : p}`;
  return [
    ...STATIC_PATHS.map((p) => ({ url: u(p), lastModified: now, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.6 })),
    ...SERVICES.map((s) => ({ url: u(`/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...COUNTRIES.map((c) => ({ url: u(`/${c.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...POSTS.map((p) => ({ url: u(`/blog/${p.slug}`), lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
