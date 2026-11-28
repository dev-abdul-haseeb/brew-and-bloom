import type { Metadata } from "next";
import { Crumbs, SectionHead } from "@/components/Layout";
import { PageHero } from "@/components/Bits";
import PlanBuilder from "@/components/Subscribe";
import { Accordion } from "@/components/Controls";
import { Stamp } from "@/components/Art";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { FAQS } from "@/lib/content";
import { OG, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Coffee Subscription — Fresh Beans Delivered",
  description: "Build a flexible coffee subscription: choose your roast style, bag size, grind and delivery schedule. 15% off every bag, free shipping, pause or cancel any time.",
  alternates: { canonical: "/subscribe/" },
  openGraph: { title: "Coffee subscription | Brew & Bloom", url: "/subscribe/", images: [OG] },
};

const subFaq = FAQS.find((f) => f.id === "subscriptions")!.items;

export default function SubscribePage() {
  return (
    <>
      <PageHero
        no="P—"
        kicker="Subscriptions"
        title="Fresh coffee on repeat"
        lede="Tell us how you like it. We'll roast it on Tuesday and post it the same week — 15% off, free shipping, no contracts."
        art={<div className="ph-stamp"><Stamp text="SAVE 15% • PAUSE ANYTIME • " inner="−15%" /></div>}
      />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Subscribe" }]} />
        <PlanBuilder />
      </section>
      <section className="section">
        <SectionHead no="?" kicker="Good to know" title={<>Subscription <em>questions</em></>} />
        <div className="narrow"><Accordion items={subFaq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} defaultOpen={0} /></div>
      </section>
      <JsonLd data={crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Subscribe", url: `${SITE_URL}/subscribe/` }])} />
    </>
  );
}
