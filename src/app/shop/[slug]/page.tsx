import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { PRODUCTS, catLabel, getProduct } from "@/lib/products";
import { OG, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const what = p.kind === "bag" ? `${p.origin && !p.origin.includes("+") ? `${p.origin} ` : ""}${p.roast ? `${p.roast} roast ` : ""}coffee` : catLabel(p.cat).toLowerCase();
  const title = `${p.name} — ${what.charAt(0).toUpperCase()}${what.slice(1)}`;
  const description = `${p.blurb} Tasting notes: ${p.notes.join(", ")}. From $${p.sizes[0].price}. ${p.kind === "bag" ? "Roasted to order every Tuesday." : "Ships in 1–2 days."}`;
  return {
    title,
    description,
    alternates: { canonical: `/shop/${p.slug}/` },
    openGraph: { title: `${p.name} | ${SITE_NAME}`, description, url: `/shop/${p.slug}/`, images: [OG] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const url = `${SITE_URL}/shop/${p.slug}/`;
  return (
    <>
      <ProductView p={p} />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            sku: `BB-${p.no}`,
            description: p.description,
            brand: { "@type": "Brand", name: SITE_NAME },
            category: catLabel(p.cat),
            image: `${SITE_URL}${OG.url}`,
            url,
            offers: p.sizes.map((s) => ({ "@type": "Offer", name: s.label, price: s.price.toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock", url })),
          },
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Shop", url: `${SITE_URL}/shop/` }, { name: p.name, url }]),
        ]}
      />
    </>
  );
}
