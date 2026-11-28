import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, SectionHead } from "@/components/Layout";
import { BrewTimer, MethodIcon } from "@/components/Brew";
import { ProductGrid } from "@/components/Shop";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { GUIDES } from "@/lib/content";
import { getProduct, type Product } from "@/lib/products";
import { OG, SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}
const get = (s: string) => GUIDES.find((g) => g.slug === s);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = get(slug);
  if (!g) return {};
  const description = `How to brew ${g.name.toLowerCase()} coffee: ${g.dose} coffee to ${g.water} water (${g.ratio}), ${g.grind.toLowerCase()} grind, ${g.temp}. Step by step, with a follow-along timer.`;
  return {
    title: `How to Make ${g.name} Coffee — Recipe & Timer`,
    description,
    alternates: { canonical: `/brew/${g.slug}/` },
    openGraph: { title: `${g.name} brew guide | Brew & Bloom`, description, url: `/brew/${g.slug}/`, images: [OG], type: "article" },
  };
}

const iso = (s: string) => {
  const h = s.match(/(\d+) hours?/);
  if (h) return `PT${h[1]}H`;
  const [m, sec] = s.split(":").map(Number);
  return `PT${m}M${sec ? `${sec}S` : ""}`;
};

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = get(slug);
  if (!g) notFound();
  const url = `${SITE_URL}/brew/${g.slug}/`;
  const others = GUIDES.filter((x) => x.slug !== g.slug);
  const coffees = g.coffee.map((s) => getProduct(s)).filter(Boolean) as Product[];
  const recipe: [string, string][] = [["Coffee", g.dose], ["Water", g.water], ["Ratio", g.ratio], ["Grind", g.grind], ["Water temp", g.temp], ["Total time", g.time]];
  return (
    <>
      <section className="guide-hero">
        <div>
          <Crumbs items={[{ href: "/", label: "Home" }, { href: "/brew/", label: "Brew guides" }, { label: g.name }]} />
          <p className="kicker mono"><b>{g.level}</b>Brew guide</p>
          <h1 className="ph-h">{g.name}</h1>
          <p className="ph-lede">{g.intro}</p>
        </div>
        <div className="guide-ic"><MethodIcon slug={g.slug} /></div>
      </section>
      <section className="section tight">
        <dl className="recipe">
          {recipe.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="guide-body">
          <div className="guide-notes">
            <h2 className="h3">You&apos;ll need</h2>
            <ul className="plain gear-list">{g.gear.map((x) => <li key={x}>{x}</li>)}</ul>
            <h2 className="h3">Tips</h2>
            <ul className="plain tips">{g.tips.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h2 className="h3">Brew along</h2>
            <BrewTimer g={g} />
          </div>
        </div>
      </section>
      <section className="section">
        <SectionHead no="→" kicker="Great in this brewer" title={<>Coffees for <em>{g.name.toLowerCase()}</em></>} />
        <div className="three">
          <ProductGrid items={coffees} />
        </div>
        <p className="other-guides mono">Other guides: {others.map((o, i) => <span key={o.slug}>{i > 0 && " · "}<Link href={`/brew/${o.slug}/`}>{o.name}</Link></span>)}</p>
      </section>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: `How to brew ${g.name.toLowerCase()} coffee`,
            description: g.intro,
            totalTime: iso(g.time),
            supply: [{ "@type": "HowToSupply", name: `${g.dose} coffee` }, { "@type": "HowToSupply", name: `${g.water} water` }],
            tool: g.gear.map((t) => ({ "@type": "HowToTool", name: t })),
            step: g.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
          },
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Brew guides", url: `${SITE_URL}/brew/` }, { name: g.name, url }]),
        ]}
      />
    </>
  );
}
