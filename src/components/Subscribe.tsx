"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { SUB_SLUG, useCart } from "@/lib/cart";
import { money } from "@/lib/fx";
import { getProduct } from "@/lib/products";
import { INK } from "@/lib/site";
import { Bag } from "./Art";
import { Segmented } from "./Controls";

const STYLES = [
  { id: "Fruity & bright", slug: "guji-hambela", text: "Light roasts. Florals, berries and citrus." },
  { id: "Sweet & balanced", slug: "morning-bloom", text: "Medium roasts. Caramel, apple, chocolate." },
  { id: "Rich & dark", slug: "night-shift", text: "Dark roasts. Cocoa, molasses, low acidity." },
  { id: "Espresso", slug: "velvet-espresso", text: "Blends and origins dialled for espresso." },
  { id: "Decaf", slug: "sleepwalker-decaf", text: "Sugarcane-processed decafs that taste great." },
  { id: "Roaster's choice", slug: "huye-natural", text: "Anything goes — our favourite lot that week." },
];
const SIZES = [
  { id: "250 g", price: 17, cups: 16 },
  { id: "500 g", price: 31, cups: 33 },
  { id: "1 kg", price: 56, cups: 66 },
];
const FREQ = [
  { id: "Every week", perMonth: 4.33 },
  { id: "Every 2 weeks", perMonth: 2.17 },
  { id: "Every 4 weeks", perMonth: 1 },
];
const GRINDS = ["Whole bean", "Filter", "Espresso", "French press"];

export default function PlanBuilder() {
  const { add } = useCart();
  const [style, setStyle] = useState(STYLES[1]);
  const [size, setSize] = useState(SIZES[0]);
  const [grind, setGrind] = useState(GRINDS[0]);
  const [freq, setFreq] = useState(FREQ[1]);
  const artRef = useRef<HTMLDivElement>(null);
  const [btn, run] = useAnimate();

  const full = size.price;
  const price = Math.round(full * 0.85 * 100) / 100;
  const monthly = price * freq.perMonth;
  const p = getProduct(style.slug)!;

  return (
    <div className="plan">
      <div className="plan-steps">
        <fieldset className="plan-step">
          <legend><span className="mono">01</span> How do you like it?</legend>
          <div className="style-grid">
            {STYLES.map((s) => {
              const sp = getProduct(s.slug)!;
              const on = style.id === s.id;
              return (
                <motion.button key={s.id} type="button" className={`style-card ${on ? "on" : ""}`} aria-pressed={on} onClick={() => setStyle(s)} whileTap={{ scale: 0.95 }} style={{ ["--c" as string]: INK[sp.inks[0]] }}>
                  <b>{s.id}</b>
                  <span>{s.text}</span>
                  {on && <motion.i layoutId="style-check" className="check" transition={{ type: "spring", stiffness: 600, damping: 30 }}>✓</motion.i>}
                </motion.button>
              );
            })}
          </div>
        </fieldset>
        <div className="plan-step">
          <p className="legend"><span className="mono">02</span> How much?</p>
          <Segmented label="Bag size" options={SIZES.map((s) => s.id)} value={size.id} onChange={(v) => setSize(SIZES.find((s) => s.id === v)!)} sub={(o) => `≈${SIZES.find((s) => s.id === o)!.cups} cups`} />
        </div>
        <div className="plan-step">
          <p className="legend"><span className="mono">03</span> Ground or whole?</p>
          <Segmented label="Grind" options={GRINDS} value={grind} onChange={setGrind} />
        </div>
        <div className="plan-step">
          <p className="legend"><span className="mono">04</span> How often?</p>
          <Segmented label="Delivery" options={FREQ.map((f) => f.id)} value={freq.id} onChange={(v) => setFreq(FREQ.find((f) => f.id === v)!)} />
        </div>
      </div>

      <aside className="plan-sum">
        <div className="plan-art" ref={artRef} style={{ ["--a" as string]: INK[p.inks[0]] }}>
          <AnimatePresence mode="popLayout">
            {/* 04 pose to pose: each style swaps in on a fresh key pose */}
            <motion.div key={p.slug} initial={{ y: -60, rotate: -14, scale: 0.8, opacity: 0 }} animate={{ y: 0, rotate: -4, scale: 1, opacity: 1 }} exit={{ y: 40, rotate: 12, scale: 0.8, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
              <Bag p={p} title={false} />
            </motion.div>
          </AnimatePresence>
          <span className="plan-size mono">{size.id}</span>
        </div>
        <p className="kicker mono">Your plan</p>
        <h3>{style.id}</h3>
        <ul className="plan-lines mono">
          <li><span>Bag</span><b>{size.id}, {grind.toLowerCase()}</b></li>
          <li><span>Delivery</span><b>{freq.id.toLowerCase()}</b></li>
          <li><span>Shipping</span><b>Free</b></li>
        </ul>
        <div className="plan-price">
          <s>{money(full)}</s>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.b key={price} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.2 }}>{money(price)}</motion.b>
          </AnimatePresence>
          <span className="mono">per delivery</span>
        </div>
        <p className="mono plan-month">≈ {money(Math.round(monthly))} a month · pause or cancel anytime</p>
        <motion.button
          ref={btn}
          className="btn big full"
          onClick={() => {
            run(btn.current, { scaleY: [1, 0.8, 1.08, 1], scaleX: [1, 1.08, 0.97, 1] }, { duration: 0.45 });
            add({ slug: SUB_SLUG, name: "Coffee subscription", opt: `${style.id} · ${size.id} · ${grind} · ${freq.id}`, price, color: INK[p.inks[0]] }, 1, artRef.current);
          }}
        >
          Add subscription
        </motion.button>
      </aside>
    </div>
  );
}
