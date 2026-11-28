import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { PageHero, Photo } from "@/components/Bits";
import CafesView from "@/components/Cafes";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { OG, PHOTOS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Cafés — Foundry Lane, Canal Street & Garden Market",
  description: "Visit Brew & Bloom: our Foundry Lane roastery café, the Canal Street espresso bar and the Garden Market cold-brew kiosk. Opening hours, addresses and what's on.",
  alternates: { canonical: "/cafes/" },
  openGraph: { title: "Our cafés | Brew & Bloom", url: "/cafes/", images: [OG] },
};

export default function CafesPage() {
  return (
    <>
      <PageHero
        no="C—"
        kicker="Visit us"
        title="Three cafés, one roaster"
        lede="Drink it where it's roasted. Every café pours the same Tuesday roast, with refills, pastries and free brew advice."
        art={<Photo id={PHOTOS.cheers} alt="Hands clinking cups of flat white and filter coffee on a café table" tone="pink" ratio="4 / 5" priority />}
      />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Cafés" }]} />
        <CafesView />
      </section>
      <JsonLd data={crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Cafés", url: `${SITE_URL}/cafes/` }])} />
    </>
  );
}
