"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { INK } from "@/lib/site";
import { INKC, PAPER, R, Stamp } from "./Art";

const CONE = "M150 206 H272 L232 300 H190 Z";
const CARAFE = "M183 312 h56 v30 c0 20 70 50 70 110 c0 40 -30 58 -98 58 c-68 0 -98 -18 -98 -58 c0 -60 70 -90 70 -110 z";
const TIP = [212, 94] as const;

/**
 * The pour-over: the kettle winds back (02 anticipation) then tilts to pour, the stream draws down,
 * the grounds bloom, and drops stretch as they fall and squash on landing (01). The carafe fills as
 * you scroll (04 pose to pose between fill levels), while steam and ripples run alongside (08 secondary action).
 */
function PourOver() {
  const ref = useRef<SVGSVGElement>(null);
  const kettle = useRef<SVGGElement>(null);
  const [phase, setPhase] = useState(0);
  const tilt = useMotionValue(0);
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const level = useTransform(() => Math.min(0.9, base.get() + Math.min(1, scrollY.get() / 900) * 0.55));
  const lift = useTransform(level, (l) => l * -178);
  const fall = useTransform(level, (l) => `${510 - l * 178 - 302}px`);

  useMotionValueEvent(tilt, "change", (r) => kettle.current?.setAttribute("transform", `rotate(${r} ${TIP[0]} ${TIP[1]})`));

  useEffect(() => {
    const t: number[] = [];
    // 02 anticipation: dip back first, then swing forward past the pour angle and settle (05 follow through)
    t.push(window.setTimeout(() => { setPhase(1); animate(tilt, [0, -7, 18, 14], { duration: 1.2, times: [0, 0.3, 0.8, 1], ease: [0.65, 0.05, 0.36, 1] }); }, 250));
    t.push(window.setTimeout(() => setPhase(2), 1250));
    t.push(window.setTimeout(() => setPhase(3), 1700));
    animate(base, 0.3, { duration: 2.8, delay: 1.7, ease: [0.65, 0.05, 0.36, 1] });
    return () => t.forEach(clearTimeout);
  }, [tilt, base]);

  return (
    <svg ref={ref} viewBox="0 0 420 520" className={`pour ${phase >= 3 ? "dripping" : ""}`} role="img" aria-label="Illustration: a gooseneck kettle pouring water into a pour-over dripper above a glass carafe">
      <defs>
        <clipPath id="cone-clip"><path d={CONE} /></clipPath>
        <clipPath id="carafe-clip"><path d={CARAFE} /></clipPath>
        <pattern id="pour-ht" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.3" fill={INKC} /></pattern>
      </defs>

      {/* carafe + coffee */}
      <g clipPath="url(#carafe-clip)">
        <motion.g style={{ y: lift }}>
          <rect x="100" y="506" width="220" height="200" fill={INK.bean} />
          <rect x="100" y="506" width="220" height="200" fill="url(#pour-ht)" opacity=".25" />
          <path className="wave" d="M60 508 q15 -7 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V530 H60 Z" fill={INK.bean} />
          <ellipse className="ripple" cx="211" cy="506" rx="18" ry="4" fill="none" stroke={INK.orange} strokeWidth="2.5" />
        </motion.g>
      </g>
      <g transform="translate(4 3)" className="riso-fill"><path d={CARAFE} fill={INK.blue} opacity=".18" /></g>
      <path d={CARAFE} fill="none" stroke={INKC} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M140 420 c-6 20 -4 40 6 56" fill="none" stroke={PAPER} strokeWidth="5" strokeLinecap="round" opacity=".8" />
      <R fill={INK.orange}><rect x="177" y="330" width="68" height="24" rx="3" /></R>
      <path d="M181 342 H241" stroke={INKC} strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />

      {/* falling drops — stretched in flight, squashed on landing */}
      <motion.circle className="drop" cx="211" cy="302" r="4.5" fill={INK.bean} style={{ ["--fall" as string]: fall }} />
      <motion.circle className="drop d2" cx="211" cy="302" r="3.5" fill={INK.bean} style={{ ["--fall" as string]: fall }} />

      {/* dripper */}
      <path d="M258 220 Q296 220 290 248 Q284 272 246 268" fill="none" stroke={INKC} strokeWidth="9" strokeLinecap="round" />
      <R fill={INK.orange}><path d={CONE} /></R>
      <g clipPath="url(#cone-clip)">
        <motion.g initial={{ scaleY: 0.4 }} animate={phase >= 2 ? { scaleY: [0.4, 1.25, 1] } : {}} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} style={{ originY: 1 }}>
          <path d="M150 244 Q211 216 272 244 V310 H150 Z" fill={INK.bean} />
          {phase >= 2 && [178, 198, 222, 244, 206].map((x, i) => <circle key={i} className={`bubble b${i}`} cx={x} cy={238 - (i % 2) * 4} r={2.4 + (i % 3)} fill={PAPER} opacity=".75" />)}
        </motion.g>
      </g>
      <R fill={PAPER}><rect x="144" y="198" width="134" height="12" rx="5" /></R>
      <ellipse cx="211" cy="306" rx="46" ry="7" fill={INK.blue} stroke={INKC} strokeWidth="2.4" className="riso-fill" />

      {/* steam from the bloom */}
      {phase >= 2 && [186, 211, 236].map((x, i) => <path key={i} className={`steam s${i}`} d={`M${x} 192 q-8 -14 0 -28 t0 -28`} fill="none" stroke={INKC} strokeWidth="2.4" strokeLinecap="round" />)}

      {/* the stream */}
      <motion.path className="stream" d={`M${TIP[0]} ${TIP[1] + 2} C 215 130 211 170 211 212`} fill="none" stroke={INK.blue} strokeWidth="4.5" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} animate={phase >= 2 ? { pathLength: 1, opacity: 1 } : {}} transition={{ duration: 0.45, ease: [0.4, 0, 1, 1] }} />

      {/* kettle, rotating around its spout tip */}
      <g ref={kettle}>
        <path d="M42 62 Q8 64 12 98 Q14 130 42 130" fill="none" stroke={INKC} strokeWidth="10" strokeLinecap="round" />
        <path d={`M146 126 C 178 128 176 96 ${TIP[0]} ${TIP[1]}`} fill="none" stroke={INKC} strokeWidth="10" strokeLinecap="round" />
        <path d={`M150 130 C 182 132 180 100 ${TIP[0] + 4} ${TIP[1] + 3}`} fill="none" stroke={INK.blue} strokeWidth="5" strokeLinecap="round" className="riso-fill" />
        <R fill={INK.blue}><path d="M40 60 Q40 42 58 42 H132 Q150 42 150 60 V130 Q150 148 132 148 H58 Q40 148 40 130 Z" /></R>
        <g clipPath="none" opacity=".3"><rect x="44" y="46" width="22" height="98" fill="url(#pour-ht)" /></g>
        <R fill={INK.orange}><rect x="62" y="28" width="66" height="14" rx="4" /></R>
        <R fill={INK.orange}><circle cx="95" cy="21" r="7" /></R>
      </g>
    </svg>
  );
}

export default function Hero() {
  const word = "BREW".split("");
  return (
    <section className="hero">
      <div className="hero-grid" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
      <motion.div className="hero-meta mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }}>
        <span>Roast No. 214</span>
        <span>Specialty coffee roasters</span>
        <span>Est. 2017</span>
      </motion.div>

      <div className="hero-copy">
        <h1 className="hero-h">
          <span className="sr-only">Brew &amp; Bloom — small-batch specialty coffee roasters</span>
          <span className="h-brew" aria-hidden="true">
            {word.map((l, i) => (
              // 01 squash & stretch: each letter falls stretched, squashes on landing, rebounds and settles
              <motion.span
                key={i}
                className="h-letter"
                initial={{ y: "-120%", scaleY: 1.5, scaleX: 0.8, opacity: 0 }}
                animate={{ y: ["-120%", "0%", "0%", "0%"], scaleY: [1.5, 0.66, 1.1, 1], scaleX: [0.8, 1.25, 0.96, 1], opacity: [0, 1, 1, 1] }}
                transition={{ duration: 0.85, delay: 0.15 + i * 0.09, times: [0, 0.5, 0.75, 1], ease: "easeOut" }}
              >
                {l}
              </motion.span>
            ))}
          </span>
          <motion.span className="h-bloom" aria-hidden="true" initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ delay: 0.75, duration: 1, ease: [0.65, 0.05, 0.36, 1] }}>
            <i>&amp;</i> Bloom
          </motion.span>
        </h1>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          <p className="hero-lede">Small-batch specialty coffee, roasted every Tuesday and at your door by Thursday.</p>
          <div className="hero-cta">
            <Link className="btn" href="/shop/">Shop coffee</Link>
            <Link className="btn ghost" href="/subscribe/">Build a subscription</Link>
          </div>
        </motion.div>
      </div>

      <div className="hero-art">
        <motion.div className="hero-sun" initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} />
        <PourOver />
        <motion.div className="hero-stamp" initial={{ scale: 2.4, opacity: 0, rotate: -40 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ delay: 2.2, type: "spring", stiffness: 300, damping: 14 }}>
          <Stamp text="FRESH ROAST • EVERY TUESDAY • " inner="214" />
        </motion.div>
        <p className="scroll-cue mono" aria-hidden="true">Scroll to pour ↓</p>
      </div>

      <ul className="hero-foot mono">
        <li><b>Tue</b> Roasted every week</li>
        <li><b>48 h</b> From roaster to post</li>
        <li><b>7</b> Direct-trade farms</li>
      </ul>
    </section>
  );
}
