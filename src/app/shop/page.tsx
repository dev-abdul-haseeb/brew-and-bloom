import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { PageHero } from "@/components/Bits";
import { ShopBrowser } from "@/components/Shop";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { Bag } from "@/components/Art";
import { OG, SITE_URL } from "@/lib/site";
import { PRODUCTS, getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop Coffee Beans, Espresso & Brew Gear",
  description: "Shop fresh-roasted single-origin coffee, house blends, espresso, decaf and brew gear. Roasted to order every Tuesday, ground how you like it, free shipping over $40.",
  alternates: { canonical: "/shop/" },
  openGraph: { title: "Shop coffee | Brew & Bloom", url: "/shop/", images: [OG] },
};

const HERO_BAGS = ["guji-hambela", "morning-bloom", "velvet-espresso"].map((s) => getProduct(s)!);

export default function ShopPage() {
  return (
    <>
      <PageHero
        no="S—"
        kicker="The roast list"
        title="Shop coffee"
        lede="Single origins, blends and espresso roasted to order every Tuesday, plus the gear to brew them."
        art={<div className="ph-bags">{HERO_BAGS.map((p, i) => <div key={p.slug} className={`ph-bag b${i}`}><Bag p={p} title={false} /></div>)}</div>}
      />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Shop" }]} />
        <ShopBrowser />
      </section>
      <JsonLd
        data={[
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Shop", url: `${SITE_URL}/shop/` }]),
          { "@context": "https://schema.org", "@type": "ItemList", name: "All products", itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/shop/${p.slug}/`, name: p.name })) },
        ]}
      />
    </>
  );
}
