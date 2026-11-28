import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import { CafesTeaser, FlavourWheel, GuidesTeaser, Letter, Origins, Reviews, RoastStages, SubTeaser } from "@/components/Home";
import { Marquee, SectionHead } from "@/components/Layout";
import { ProductGrid } from "@/components/Shop";
import { Photo } from "@/components/Bits";
import JsonLd from "@/components/JsonLd";
import { getProduct } from "@/lib/products";
import { PHOTOS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const ROASTING = ["guji-hambela", "morning-bloom", "velvet-espresso", "huila-el-paraiso"].map((s) => getProduct(s)!);

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={["Fresh roast every Tuesday", "Free shipping over $40", "7 direct-trade farms", "Compostable bags", "Subscribers save 15%"]} variant="orange" />

      <section className="section" id="roasting">
        <SectionHead no="01" kicker="On the roaster this week" title={<>This week&apos;s <em>roasts</em></>} hint="Roasted to order on Tuesday. Choose your grind on each bag." action={<Link className="link-arrow" href="/shop/">Shop all 20</Link>} />
        <ProductGrid items={ROASTING} />
      </section>

      <section className="section split-photo">
        <Photo id={PHOTOS.pourover} alt="Coffee being poured from a gooseneck kettle into a pour-over dripper" tone="orange" ratio="4 / 5" />
        <div className="sp-copy">
          <p className="kicker mono"><b>02</b>Find your coffee</p>
          <h2 className="h2">What does your <em>perfect cup</em> taste like?</h2>
          <p>Coffee is fruit. Depending on where it grew and how we roast it, it can taste of jasmine, blackcurrant, toffee or dark chocolate. Spin the wheel below and we&apos;ll match a flavour to a bag.</p>
        </div>
      </section>

      <section className="section wheel-sec" aria-label="Flavour wheel">
        <FlavourWheel />
      </section>

      <section className="section dark">
        <SectionHead no="03" kicker="Where it grows" title={<>Eight origins, <em>one rule:</em> pay farmers well.</>} hint="We buy direct or through transparent importers, and publish what we pay." />
        <Origins />
      </section>

      <section className="section">
        <SectionHead no="04" kicker="Roasted every Tuesday" title={<>From green seed <em>to brown bean</em> in ten minutes</>} />
        <RoastStages />
      </section>

      <SubTeaser />

      <section className="section">
        <SectionHead no="06" kicker="Brew guides" title={<>Better coffee at home, <em>step by step</em></>} action={<Link className="link-arrow" href="/brew/">All guides</Link>} />
        <GuidesTeaser />
      </section>

      <section className="section">
        <SectionHead no="07" kicker="Come say hi" title={<>Three cafés, <em>one roaster</em></>} action={<Link className="link-arrow" href="/cafes/">Visit us</Link>} />
        <CafesTeaser />
      </section>

      <Marquee items={["Guji Hambela", "Velvet Espresso", "Morning Bloom", "Huye Natural", "Night Shift", "Tarrazú Honey"]} variant="blue" reverse />

      <section className="section">
        <SectionHead no="—" kicker="Kind words" title={<>Our regulars <em>say it best</em></>} />
        <Reviews />
      </section>

      <Letter />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "This week's roasts",
          itemListElement: ROASTING.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/shop/${p.slug}/`, name: p.name })),
        }}
      />
    </>
  );
}
