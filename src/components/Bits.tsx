"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView } from "motion/react";
import { img } from "@/lib/site";
import { Reg } from "./Art";

/** Riso photo: greyscale image printed onto an ink colour, with a halftone layer that slides off on hover. */
export function Photo({ id, alt, tone = "orange", className = "", ratio, priority = false }: { id: string; alt: string; tone?: "orange" | "blue" | "pink" | "green"; className?: string; ratio?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <motion.figure className={`photo tone-${tone} ${className}`} style={ratio ? { aspectRatio: ratio } : undefined} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        className="photo-in"
        variants={{ hide: { clipPath: "inset(0 0 100% 0)" }, show: { clipPath: "inset(0 0 0% 0)" } }}
        transition={{ duration: 1.1, ease: [0.65, 0.05, 0.36, 1] }}
      >
        {!failed && <img src={img(id)} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />}
        <span className="photo-ht" aria-hidden="true" />
      </motion.div>
      <Reg className="r1" />
    </motion.figure>
  );
}

export function PageHero({ no, kicker, title, lede, children, art }: { no: string; kicker: string; title: string; lede?: string; children?: ReactNode; art?: ReactNode }) {
  const words = title.split(" ");
  return (
    <section className="page-hero">
      <div className="ph-copy">
        <p className="kicker mono"><b>{no}</b>{kicker}</p>
        <h1 className="ph-h">
          {words.map((w, i) => (
            // the space sits between the clipping spans, so it isn't swallowed by inline-block
            <Fragment key={i}>
              {i > 0 && " "}
              <span className="ph-w">
                <motion.span initial={{ y: "110%", rotate: 4 }} animate={{ y: "0%", rotate: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}>
                  {w}
                </motion.span>
              </span>
            </Fragment>
          ))}
        </h1>
        {lede && (
          <motion.p className="ph-lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}>
            {lede}
          </motion.p>
        )}
        {children}
      </div>
      {art && <div className="ph-art">{art}</div>}
    </section>
  );
}

/** Numbers count up with slow-in/slow-out (06). */
export function CountUp({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, { duration: 1.8, ease: [0.65, 0.05, 0.36, 1], onUpdate: (v) => (el.textContent = v.toLocaleString("en-US", { maximumFractionDigits: decimals, minimumFractionDigits: decimals }) + suffix) });
    return () => c.stop();
  }, [inView, to, suffix, decimals]);
  return <span ref={ref}>{(0).toFixed(decimals)}{suffix}</span>;
}
