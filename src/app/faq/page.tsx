import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs } from "@/components/Layout";
import { PageHero } from "@/components/Bits";
import { Accordion } from "@/components/Controls";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { FAQS } from "@/lib/content";
import { CONTACT_EMAIL, OG, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ — Shipping, Subscriptions, Freshness & Returns",
  description: "Answers about roasting and shipping days, shipping costs, coffee subscriptions, freshness, storage, grind sizes and our 30-day happiness promise.",
  alternates: { canonical: "/faq/" },
  openGraph: { title: "FAQ | Brew & Bloom", url: "/faq/", images: [OG] },
};

export default function FaqPage() {
  return (
    <>
      <PageHero no="Q—" kicker="Help" title="Questions, answered" lede="Can't find it here? Email us — a real human (who has probably had too much coffee) will reply within a day." />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "FAQ" }]} />
        <nav className="faq-nav mono" aria-label="FAQ topics">
          {FAQS.map((g) => <a key={g.id} href={`#${g.id}`}>{g.group}</a>)}
        </nav>
        <div className="faq">
          {FAQS.map((g) => (
            <div key={g.id} id={g.id} className="faq-group">
              <h2 className="h3">{g.group}</h2>
              <Accordion items={g.items.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
            </div>
          ))}
        </div>
        <p className="faq-more">Still stuck? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or <Link href="/cafes/">pop into a café</Link>.</p>
      </section>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "FAQ", url: `${SITE_URL}/faq/` }]),
        ]}
      />
    </>
  );
}
