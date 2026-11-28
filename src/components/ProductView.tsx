"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useAnimate, useMotionValue, useSpring, useTransform } from "motion/react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/fx";
import { catLabel, isCoffee, related, type Product } from "@/lib/products";
import { GUIDES } from "@/lib/content";
import { FREE_SHIPPING, INK } from "@/lib/site";
import { ProductArt, Reg } from "./Art";
import { Accordion, Meter, QtyStepper, SaveButton, Segmented } from "./Controls";
import { Crumbs, SectionHead } from "./Layout";
import { ProductGrid } from "./Shop";

export default function ProductView({ p }: { p: Product }) {
  const { addProduct, saved, toggleSave } = useCart();
  const [size, setSize] = useState(p.sizes[0].label);
  const [choice, setChoice] = useState(p.option?.values[0]);
  const [qty, setQty] = useState(1);
  const price = p.sizes.find((s) => s.label === size)?.price ?? p.sizes[0].price;
  const stageRef = useRef<HTMLDivElement>(null);
  const [btnScope, run] = useAnimate();

  // 05 follow through: the art lags behind the pointer on soft springs
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 14 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 14 });
  const sx = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), { stiffness: 120, damping: 16 });

  const onMove = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const add = async () => {
    // 02 anticipation: squash down, then spring up as the bean launches
    run(btnScope.current, { scaleY: [1, 0.8, 1.08, 1], scaleX: [1, 1.08, 0.97, 1] }, { duration: 0.45, times: [0, 0.3, 0.65, 1] });
    addProduct(p, size, choice, qty, stageRef.current);
  };

  const guides = GUIDES.filter((g) => p.brew?.includes(g.slug));
  const details: [string, string | undefined][] = [
    ["Origin", p.origin],
    ["Region", p.region],
    ["Process", p.process],
    ["Altitude", p.altitude],
    ["Varietal", p.varietal],
    ["Roast", p.roast ? `${p.roast[0].toUpperCase()}${p.roast.slice(1)}` : undefined],
  ];

  return (
    <>
      <section className="pdp">
        <div className="pdp-stage" onPointerMove={onMove} onPointerLeave={() => { px.set(0); py.set(0); }} style={{ ["--a" as string]: INK[p.inks[0]], ["--b" as string]: INK[p.inks[1]] }}>
          <Reg className="r1" /><Reg className="r2" /><Reg className="r3" /><Reg className="r4" />
          <span className="pdp-no mono">No.{p.no}</span>
          <motion.div className="pdp-shadow" style={{ x: sx }} />
          <motion.div ref={stageRef} className="pdp-art" style={{ rotateX: rx, rotateY: ry }} initial={{ y: -80, scaleY: 1.2, opacity: 0 }} animate={{ y: 0, scaleY: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 13 }}>
            <ProductArt p={p} />
          </motion.div>
        </div>

        <div className="pdp-info">
          <Crumbs items={[{ href: "/", label: "Home" }, { href: "/shop/", label: "Shop" }, { href: `/shop/?cat=${p.cat}`, label: catLabel(p.cat) }, { label: p.name }]} />
          <p className="kicker mono">{p.origin ?? catLabel(p.cat)}{p.process ? ` · ${p.process}` : ""}</p>
          <h1 className="pdp-h">{p.name}</h1>
          <ul className="notes">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          <p className="pdp-blurb">{p.description}</p>

          <div className="pdp-buy">
            {p.sizes.length > 1 && <Segmented label="Size" options={p.sizes.map((s) => s.label)} value={size} onChange={setSize} sub={(o) => money(p.sizes.find((s) => s.label === o)!.price)} />}
            {p.option && <Segmented label={p.option.label} options={p.option.values} value={choice ?? p.option.values[0]} onChange={setChoice} />}
            <div className="pdp-row">
              <QtyStepper value={qty} onChange={setQty} />
              <motion.button ref={btnScope} className="btn big" onClick={add}>
                Add to bag —{" "}
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={price * qty} initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }} transition={{ duration: 0.18 }}>
                    {money(price * qty)}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
              <SaveButton on={saved.includes(p.slug)} onToggle={() => toggleSave(p.slug)} label={p.name} />
            </div>
            <p className="ship-note mono">{isCoffee(p) ? "Roasted next Tuesday · ships within 48 h · " : "Ships in 1–2 days · "}free shipping over {money(FREE_SHIPPING)}</p>
          </div>

          {p.profile && (
            <div className="profile">
              <Meter label="Acidity" value={p.profile.acidity} />
              <Meter label="Body" value={p.profile.body} />
              <Meter label="Sweetness" value={p.profile.sweetness} />
            </div>
          )}

          <Accordion
            defaultOpen={0}
            items={[
              ...(isCoffee(p)
                ? [{ q: "The details", a: <dl className="details">{details.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}</dl> }]
                : [{ q: "The details", a: <ul className="plain">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul> }]),
              ...(guides.length
                ? [{ q: "How to brew it", a: <p>Best in: {guides.map((g, i) => <span key={g.slug}>{i > 0 && ", "}<Link href={`/brew/${g.slug}/`}>{g.name.toLowerCase()}</Link></span>)}. Each guide has a step-by-step timer you can follow along with.</p> }]
                : []),
              { q: "Shipping & freshness", a: <p>{isCoffee(p) ? "We roast every Tuesday and ship Wednesday–Thursday. Coffee tastes best 4–30 days after roasting; the roast date is stamped on every bag." : "Gear ships from our roastery in 1–2 working days."} Standard shipping $5, free over {money(FREE_SHIPPING)}. Not happy? We'll make it right within 30 days.</p> },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <SectionHead no="→" kicker="Pairs well with" title={<>You might also <em>like</em></>} action={<Link className="link-arrow" href="/shop/">See all</Link>} />
        <ProductGrid items={related(p, 4)} />
      </section>
    </>
  );
}
