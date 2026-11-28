import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs, Reveal, SectionHead } from "@/components/Layout";
import { CountUp, PageHero, Photo } from "@/components/Bits";
import { Stamp } from "@/components/Art";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { TIMELINE, VALUES } from "@/lib/content";
import { INK, OG, PHOTOS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Our Story, Sourcing & Values",
  description: "Brew & Bloom started in a garage in 2017 with a 1 kg roaster. Today we roast every Tuesday, buy direct from seven farms and run three neighbourhood cafés.",
  alternates: { canonical: "/about/" },
  openGraph: { title: "About | Brew & Bloom", url: "/about/", images: [OG] },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        no="A—"
        kicker="Our story"
        title="It started with a garage that smelled like toast"
        lede="Two friends, one second-hand roaster and a stubborn belief that great coffee shouldn't need a dictionary."
        art={<Photo id={PHOTOS.roasting} alt="A hand scooping freshly roasted coffee beans from a cooling tray" tone="orange" ratio="4 / 5" priority />}
      />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "About" }]} />
        <div className="stats">
          <div><b><CountUp to={214} /></b><span>Tuesday roasts so far</span></div>
          <div><b><CountUp to={7} /></b><span>Direct-trade farms</span></div>
          <div><b><CountUp to={38} suffix="%" /></b><span>Above Fairtrade minimum, on average</span></div>
          <div><b><CountUp to={3} /></b><span>Neighbourhood cafés</span></div>
        </div>
      </section>

      <section className="section split-photo">
        <div className="sp-copy">
          <p className="kicker mono"><b>01</b>Why we roast</p>
          <h2 className="h2">Coffee is a fruit. <em>We roast it like one.</em></h2>
          <p>Most coffee is roasted dark enough to taste the same wherever it came from. We go lighter and slower, so an Ethiopian tastes like jasmine and a Kenyan like blackcurrant. Then we write it on the bag in plain English.</p>
          <p>We roast once a week, in small batches, only what&apos;s been ordered. Nothing sits on a shelf.</p>
        </div>
        <Photo id={PHOTOS.cupsCircle} alt="Eight cups of coffee arranged in a circle on a wooden table, seen from above" tone="blue" ratio="4 / 5" />
      </section>

      <section className="section">
        <SectionHead no="02" kicker="What we promise" title={<>Four things we <em>won&apos;t</em> compromise on</>} />
        <div className="values">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06} className="value">
              <span className="value-dot" style={{ background: INK[v.ink as keyof typeof INK] }} aria-hidden="true" />
              <span className="mono">0{i + 1}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section dark">
        <SectionHead no="03" kicker="Timeline" title={<>Nine years, <em>214 roasts</em></>} />
        <ol className="timeline">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.05}>
              <li><b className="mono">{t.year}</b><p>{t.text}</p></li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section about-end">
        <Stamp text="ROASTED WITH CARE • SINCE 2017 • " inner="B&B" className="about-stamp" />
        <h2 className="h2">Come and taste <em>for yourself.</em></h2>
        <div className="row-btns">
          <Link className="btn" href="/shop/">Shop coffee</Link>
          <Link className="btn ghost" href="/cafes/">Visit a café</Link>
        </div>
      </section>
      <JsonLd data={crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "About", url: `${SITE_URL}/about/` }])} />
    </>
  );
}
