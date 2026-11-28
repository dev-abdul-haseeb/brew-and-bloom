import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";
import { GUIDES } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { p: "/", pr: 1 },
    { p: "/shop/", pr: 0.9 },
    { p: "/subscribe/", pr: 0.9 },
    { p: "/brew/", pr: 0.7 },
    { p: "/cafes/", pr: 0.6 },
    { p: "/about/", pr: 0.5 },
    { p: "/faq/", pr: 0.5 },
  ].map(({ p, pr }) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: pr }));
  return [
    ...pages,
    ...PRODUCTS.map((p) => ({ url: `${SITE_URL}/shop/${p.slug}/`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...GUIDES.map((g) => ({ url: `${SITE_URL}/brew/${g.slug}/`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
