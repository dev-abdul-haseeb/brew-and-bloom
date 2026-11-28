"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/fx";
import { CAFES, FLAVOURS, GUIDES, ORIGINS, REVIEWS, STAGES } from "@/lib/content";
import { fromPrice, getProduct, type Product } from "@/lib/products";
import { INK, PHOTOS } from "@/lib/site";
import { Bag, INKC, ProductArt, Stamp } from "./Art";
import { Photo } from "./Bits";
import { GuideCard } from "./Brew";
import { Reveal } from "./Layout";

/* =========================================================
   Flavour wheel — 02 anticipation, 06 slow out, 05 follow through
   ========================================================= */
const N = FLAVOURS.length;
const SEG = 360 / N;
const pt = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [200 + Math.cos(a) * r, 200 + Math.sin(a) * r];
};
const segPath = (i: number) => {
  const a0 = -90 + i * SEG - SEG / 2;
  const a1 = a0 + SEG;
  const [x0, y0] = pt(188, a0);
  const [x1, y1] = pt(188, a1);
  const [x2, y2] = pt(62, a1);
  const [x3, y3] = pt(62, a0);
  return `M${x0} ${y0} A188 188 0 0 1 ${x1} ${y1} L${x2} ${y2} A62 62 0 0 0 ${x3} ${y3} Z`;
};
const mod = (n: number, m: number) => ((n % m) + m) % m;

export function FlavourWheel() {
  const rot = useMotionValue(0);
  const [sel, setSel] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const pointer = useMotionValue(0);
  const { addProduct } = useCart();
  const artRef = useRef<HTMLDivElement>(null);

  const wobble = () => animate(pointer, [0, 22, -12, 6, 0], { duration: 0.8, ease: "easeOut" });

  const spin = async () => {
    if (busy) return;
    setBusy(true);
    setSel(null);
    const k = Math.floor(Math.random() * N);
    const cur = rot.get();
    // 02 anticipation: wind back first…
    await animate(rot, cur - 28, { duration: 0.38, ease: [0.3, 0, 0.4, 1] });
    // …then a long spin that slows into place (06 slow out)
    const base = cur + 1080;
    const final = base + mod(-k * SEG - base, 360);
    await animate(rot, final, { duration: 2.7, ease: [0.12, 0.8, 0.18, 1] });
    wobble();
    setSel(k);
    setBusy(false);
  };

  const choose = async (k: number) => {
    if (busy) return;
    const cur = rot.get();
    const delta = mod(-k * SEG - cur + 180, 360) - 180;
    setSel(k);
    // 09 snappy: a short, stiff turn to the chosen slice
    await animate(rot, cur + delta, { type: "spring", stiffness: 260, damping: 22 });
    wobble();
  };

  const f = sel != null ? FLAVOURS[sel] : null;
  const p = f ? getProduct(f.slug) : undefined;

  return (
    <div className="wheel-wrap">
      <div className="wheel">
        <motion.svg viewBox="0 0 40 30" className="wheel-pointer" style={{ rotate: pointer }} aria-hidden="true">
          <path d="M4 2 H36 L20 28 Z" fill={INKC} />
          <path d="M8 6 H32 L20 25 Z" fill={INK.orange} />
        </motion.svg>
        <svg viewBox="0 0 400 400" role="group" aria-label="Flavour wheel">
          <motion.g style={{ rotate: rot }}>
            {FLAVOURS.map((fl, i) => {
              const ac = -90 + i * SEG;
              const [tx, ty] = pt(126, ac);
              return (
                <g key={fl.id} className={`slice ${sel === i ? "on" : ""}`} onClick={() => choose(i)} role="button" tabIndex={0} aria-label={fl.label} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), choose(i))}>
                  <path d={segPath(i)} fill={INK[fl.ink]} className="slice-fill" />
                  <path d={segPath(i)} fill="none" stroke={INKC} strokeWidth="2.4" />
                  <text x={tx} y={ty} transform={`rotate(${ac + 90} ${tx} ${ty})`} textAnchor="middle" dominantBaseline="middle" className="slice-t">
                    {fl.label.toUpperCase()}
                  </text>
                </g>
              );
            })}
            <circle cx="200" cy="200" r="190" fill="none" stroke={INKC} strokeWidth="3" />
          </motion.g>
        </svg>
        <motion.button className="wheel-hub" onClick={spin} disabled={busy} whileTap={{ scale: 0.86 }} aria-label="Spin the flavour wheel">
          {busy ? "…" : "Spin"}
        </motion.button>
      </div>

      <div className="wheel-out" aria-live="polite">
        <AnimatePresence mode="wait">
          {f && p ? (
            <motion.div key={f.id} className="wheel-res" initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
              <p className="kicker mono">You like it…</p>
              <h3 className="wheel-flav" style={{ color: INK[f.ink] }}>{f.label}</h3>
              <p>{f.line}</p>
              <div className="wheel-pick">
                <div className="wheel-art" ref={artRef}><ProductArt p={p} /></div>
                <div>
                  <span className="mono">Try</span>
                  <Link href={`/shop/${p.slug}/`}><b>{p.name}</b></Link>
                  <span className="mono">{p.notes.join(" · ")}</span>
                  <div className="row-btns">
                    <motion.button className="btn" whileTap={{ scaleY: 0.82, scaleX: 1.08 }} onClick={() => addProduct(p, p.sizes[0].label, p.option?.values[0], 1, artRef.current)}>Add — {money(fromPrice(p))}</motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="empty" className="wheel-res idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="kicker mono">Not sure what to buy?</p>
              <h3 className="wheel-flav">{busy ? "Spinning…" : "Spin the wheel"}</h3>
              <p>{busy ? "Fate is choosing your next coffee." : "Or tap the flavour you like best. We'll match it to a coffee on the roast list."}</p>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="wheel-chips">
          {FLAVOURS.map((fl, i) => (
            <button key={fl.id} className={`chip ${sel === i ? "on" : ""}`} style={{ ["--c" as string]: INK[fl.ink] }} onClick={() => choose(i)} aria-pressed={sel === i}>{fl.label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   Origins — a floating bag follows the cursor (05 follow through, 07 arcs)
   ========================================================= */
export function Origins() {
  const box = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<Product | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 20 });
  const y = useSpring(my, { stiffness: 220, damping: 20 });
  const rotate = useTransform(useVelocity(x), [-1500, 1500], [-25, 25]);

  return (
    <div
      className="origins"
      ref={box}
      onPointerMove={(e) => {
        const r = box.current!.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setHover(null)}
    >
      <ol className="o-list">
        {ORIGINS.map((o, i) => {
          const p = getProduct(o.slug)!;
          return (
            <motion.li key={o.country} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.7, delay: i * 0.04, ease: [0.65, 0.05, 0.36, 1] }} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(p)} style={{ ["--c" as string]: INK[p.inks[0]] }}>
              <Link href={`/shop/${p.slug}/`}>
                <span className="o-no mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="o-country">{o.country}</span>
                <span className="o-meta mono"><span>{o.region}</span><span>{o.process}</span><span>{o.alt}</span></span>
                <span className="o-coffee">{p.name} <em>→</em></span>
              </Link>
            </motion.li>
          );
        })}
      </ol>
      <motion.div className="o-float" style={{ x, y, rotate }} aria-hidden="true">
        <AnimatePresence mode="popLayout">
          {hover && (
            <motion.div key={hover.slug} initial={{ scale: 0.3, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ type: "spring", stiffness: 420, damping: 22 }}>
              <Bag p={hover} title={false} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* =========================================================
   Roast stages — one bean moves between four key poses (04 pose to pose)
   ========================================================= */
const POSES = [
  { rotate: -24, scale: 0.78, y: 10 },
  { rotate: 12, scale: 0.9, y: 0 },
  { rotate: -8, scale: 1.04, y: -6 },
  { rotate: 16, scale: 1.12, y: -10 },
];

function StageStep({ s, i, onActive }: { s: (typeof STAGES)[number]; i: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  return (
    <div ref={ref} className={`stage ${inView ? "on" : ""}`}>
      <p className="mono"><b>{s.n}</b> · {s.time} · {s.temp}°C</p>
      <h3>{s.title}</h3>
      <p>{s.text}</p>
    </div>
  );
}

export function RoastStages() {
  const [active, setActive] = useState(0);
  const s = STAGES[active];
  return (
    <div className="roast">
      <div className="roast-vis">
        <div className="roast-sticky">
          <motion.div className="roast-temp mono" key={s.temp} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
            {s.temp}°C
          </motion.div>
          <motion.svg viewBox="0 0 200 240" className="roast-bean" animate={POSES[active]} transition={{ type: "spring", stiffness: 140, damping: 12 }} aria-hidden="true">
            <motion.ellipse cx="104" cy="124" rx="78" ry="104" className="riso-fill" animate={{ fill: s.colour }} transition={{ duration: 0.9, ease: [0.65, 0.05, 0.36, 1] }} />
            <ellipse cx="100" cy="120" rx="78" ry="104" fill="none" stroke={INKC} strokeWidth="4" />
            <path d="M100 18c-30 38-30 62 0 102s30 64 0 102" fill="none" stroke={INKC} strokeWidth="6" strokeLinecap="round" />
            {/* first crack: the bean splits and flakes fly (10 exaggeration) */}
            <AnimatePresence>
              {active >= 2 && (
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <path d="M60 70 l10 12 -6 8 10 10" fill="none" stroke={INKC} strokeWidth="3" strokeLinecap="round" />
                  <path d="M140 150 l-10 10 6 8 -8 12" fill="none" stroke={INKC} strokeWidth="3" strokeLinecap="round" />
                  {[[-30, -40], [40, -30], [-40, 30], [36, 44]].map(([dx, dy], k) => (
                    <motion.rect key={`${active}-${k}`} x="96" y="116" width="8" height="5" fill={INK.orange} initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }} animate={{ x: dx * 2.2, y: dy * 2.2 + 30, rotate: 200, opacity: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
                  ))}
                </motion.g>
              )}
            </AnimatePresence>
          </motion.svg>
          <div className="roast-bar" aria-hidden="true">
            {STAGES.map((st, i) => <i key={st.n} className={i <= active ? "on" : ""} style={{ background: i <= active ? st.colour : undefined }} />)}
          </div>
        </div>
      </div>
      <div className="roast-steps">
        {STAGES.map((st, i) => <StageStep key={st.n} s={st} i={i} onActive={setActive} />)}
      </div>
    </div>
  );
}

/* =========================================================
   Subscription teaser — bags drop in and squash on landing (01)
   ========================================================= */
export function SubTeaser() {
  const bags = ["morning-bloom", "guji-hambela", "velvet-espresso"].map((s) => getProduct(s)!);
  return (
    <section className="sub-teaser">
      <div className="st-copy">
        <p className="kicker mono"><b>05</b>Subscriptions</p>
        <h2 className="h2">Never run out of <em>good coffee.</em></h2>
        <ul className="st-list">
          <li><b>15%</b> off every bag</li>
          <li><b>Free</b> shipping, always</li>
          <li><b>Pause</b> or skip any time</li>
        </ul>
        <Link className="btn" href="/subscribe/">Build your plan</Link>
      </div>
      <div className="st-bags" aria-hidden="true">
        {bags.map((b, i) => (
          <motion.div
            key={b.slug}
            className={`st-bag b${i}`}
            initial={{ y: -320, scaleY: 1.3, scaleX: 0.85, opacity: 0 }}
            whileInView={{ y: [-320, 0, 0, 0], scaleY: [1.3, 0.72, 1.08, 1], scaleX: [0.85, 1.2, 0.97, 1], opacity: [0, 1, 1, 1] }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.18, times: [0, 0.55, 0.78, 1], ease: "easeOut" }}
          >
            <Bag p={b} title={false} />
          </motion.div>
        ))}
        <Stamp className="st-stamp" text="SAVE 15% • FREE SHIPPING • " inner="−15%" />
      </div>
    </section>
  );
}

export function GuidesTeaser() {
  return (
    <div className="guides">
      {GUIDES.slice(0, 3).map((g, i) => <GuideCard key={g.slug} g={g} i={i} />)}
    </div>
  );
}

export function CafesTeaser() {
  return (
    <div className="cafes-teaser">
      <Photo id={PHOTOS.counter} alt="The bar at our Foundry Lane roastery café, with grinders and espresso machine" tone="blue" ratio="4 / 3" />
      <ul className="ct-list">
        {CAFES.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.08}>
            <li>
              <Link href={`/cafes/#${c.slug}`}>
                <span className="mono">{c.kind}</span>
                <b>{c.name}</b>
                <span>{c.address}</span>
                <em className="mono">Mon–Fri {c.hours.weekdays[0]}:00–{c.hours.weekdays[1]}:00</em>
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export function Reviews() {
  return (
    <div className="reviews">
      {REVIEWS.map((r, i) => (
        <motion.figure key={r.name} className={`review rv${i}`} initial={{ opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }} whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1 : -1 }} whileHover={{ rotate: 0, y: -6 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: "spring", stiffness: 200, damping: 18, delay: i * 0.06 }}>
          <span className="q" aria-hidden="true">“</span>
          <blockquote>{r.text}</blockquote>
          <figcaption className="mono"><b>{r.name}</b> · {r.where}<br />on {r.product}</figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

export function Letter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "err" | "ok">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  return (
    <section className="letter">
      <div>
        <p className="kicker mono"><b>08</b>Roast notes</p>
        <h2 className="h2">One email a week. <em>New lots first.</em></h2>
        <p>What we&apos;re roasting on Tuesday, a brew tip, and early access to tiny micro-lots before they sell out.</p>
      </div>
      <AnimatePresence mode="wait">
        {state === "ok" ? (
          <motion.div key="ok" className="letter-ok" initial={{ scale: 2.4, rotate: -25, opacity: 0 }} animate={{ scale: 1, rotate: -6, opacity: 1 }} transition={{ type: "spring", stiffness: 380, damping: 14 }}>
            <Stamp text="ON THE LIST • SEE YOU TUESDAY • " inner="✓" />
            <p>You&apos;re in. See you Tuesday.</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            className={`letter-f ${state === "err" ? "err" : ""}`}
            noValidate
            exit={{ opacity: 0, y: -20 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!/^\S+@\S+\.\S+$/.test(email)) {
                setState("err");
                if (formRef.current) animate(formRef.current, { x: [0, -14, 12, -8, 5, 0] }, { duration: 0.45 });
                return;
              }
              setState("ok");
            }}
          >
            <label className="sr-only" htmlFor="nl-email">Email address</label>
            <input id="nl-email" type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} aria-invalid={state === "err"} />
            <motion.button className="btn" type="submit" whileTap={{ scaleY: 0.84, scaleX: 1.06 }}>Subscribe</motion.button>
            {state === "err" && <small className="mono">Please enter a valid email address.</small>}
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
}

