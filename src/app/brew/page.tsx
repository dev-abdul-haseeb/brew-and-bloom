import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { PageHero, Photo } from "@/components/Bits";
import { GuideCard } from "@/components/Brew";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { GUIDES } from "@/lib/content";
import { OG, PHOTOS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Coffee Brew Guides — Pour-Over, French Press, Moka, Cold Brew & Espresso",
  description: "Step-by-step coffee brew guides with recipes, grind sizes, ratios and a follow-along timer. Pour-over, French press, moka pot, cold brew and espresso.",
  alternates: { canonical: "/brew/" },
  openGraph: { title: "Brew guides | Brew & Bloom", url: "/brew/", images: [OG] },
};

export default function BrewPage() {
  return (
    <>
      <PageHero
        no="B—"
        kicker="Brew guides"
        title="Better coffee at home"
        lede="Five methods, exact recipes and a timer that walks you through every pour. No barista training required."
        art={<Photo id={PHOTOS.portafilters} alt="Espresso portafilters with ground coffee, beans and latte art" tone="blue" ratio="4 / 5" priority />}
      />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Brew guides" }]} />
        <div className="guides all">{GUIDES.map((g, i) => <GuideCard key={g.slug} g={g} i={i} />)}</div>
        <div className="basics">
          <h2 className="h3">The three basics</h2>
          <ol>
            <li><b>Weigh everything.</b> A cheap kitchen scale beats any fancy brewer. Ratios are by weight.</li>
            <li><b>Grind just before brewing.</b> Ground coffee loses its aroma within minutes.</li>
            <li><b>Use good water just off the boil.</b> Filtered, around 92–96°C. If it tastes good, it brews good.</li>
          </ol>
        </div>
      </section>
      <JsonLd data={crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Brew guides", url: `${SITE_URL}/brew/` }])} />
    </>
  );
}
