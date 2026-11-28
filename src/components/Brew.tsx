"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import type { Guide } from "@/lib/content";
import { INK } from "@/lib/site";
import { INKC, PAPER, R } from "./Art";

/** Small two-ink illustration of each brew method. */
export function MethodIcon({ slug }: { slug: string }) {
  let inner;
  switch (slug) {
    case "pour-over":
      inner = (
        <>
          <R fill={INK.blue}><path d="M24 70 H76 L72 96 Q71 100 66 100 H34 Q29 100 28 96 Z" /></R>
          <R fill={INK.orange}><path d="M18 26 H82 L62 62 H38 Z" /></R>
          <R fill={PAPER}><rect x="14" y="20" width="72" height="8" rx="3" /></R>
        </>
      );
      break;
    case "french-press":
      inner = (
        <>
          <path d="M50 6 V22 M40 6 H60" stroke={INKC} strokeWidth="3" strokeLinecap="round" />
          <path d="M74 40 Q90 40 90 58 Q90 76 74 76" fill="none" stroke={INKC} strokeWidth="6" strokeLinecap="round" />
          <R fill={INK.bean}><rect x="26" y="48" width="48" height="48" rx="3" /></R>
          <R fill={INK.blue}><rect x="24" y="22" width="52" height="76" rx="4" /></R>
          <rect x="24" y="22" width="52" height="8" fill={INK.orange} stroke={INKC} strokeWidth="2.4" />
        </>
      );
      break;
    case "moka-pot":
      inner = (
        <>
          <path d="M70 30 L86 22" stroke={INKC} strokeWidth="6" strokeLinecap="round" />
          <R fill={INK.orange}><path d="M30 12 H70 L64 48 H36 Z" /></R>
          <R fill={INK.blue}><path d="M36 54 H64 L72 96 H28 Z" /></R>
          <R fill={PAPER}><rect x="30" y="46" width="40" height="10" rx="2" /></R>
        </>
      );
      break;
    case "cold-brew":
      inner = (
        <>
          <R fill={INK.bean}><rect x="26" y="40" width="48" height="56" rx="6" /></R>
          <R fill={INK.blue}><rect x="22" y="18" width="56" height="80" rx="8" /></R>
          <R fill={INK.orange}><rect x="26" y="8" width="48" height="12" rx="3" /></R>
          {[[38, 54], [56, 66], [44, 78]].map(([x, y], i) => <rect key={i} x={x} y={y} width="10" height="10" rx="2" fill={PAPER} stroke={INKC} strokeWidth="2" transform={`rotate(${i * 20} ${x + 5} ${y + 5})`} />)}
        </>
      );
      break;
    default:
      inner = (
        <>
          <path d="M70 52 Q86 52 86 64 Q86 76 70 76" fill="none" stroke={INKC} strokeWidth="6" strokeLinecap="round" />
          <R fill={INK.blue}><ellipse cx="50" cy="94" rx="40" ry="6" /></R>
          <R fill={INK.orange}><path d="M24 44 H76 L70 82 Q68 90 60 90 H40 Q32 90 30 82 Z" /></R>
          <ellipse cx="50" cy="46" rx="25" ry="4" fill={INK.bean} stroke={INKC} strokeWidth="2.4" />
        </>
      );
  }
  return <svg viewBox="0 0 100 104" className="method" aria-hidden="true">{inner}</svg>;
}

export function GuideCard({ g, i = 0 }: { g: Guide; i?: number }) {
  return (
    <motion.article className="guide-card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.65, 0.05, 0.36, 1] }}>
      <Link href={`/brew/${g.slug}/`}>
        <span className="g-no mono">{String(i + 1).padStart(2, "0")}</span>
        <div className="g-ic"><MethodIcon slug={g.slug} /></div>
        <h3>{g.name}</h3>
        <p>{g.short}</p>
        <ul className="g-specs mono">
          <li>{g.ratio}</li>
          <li>{g.time}</li>
          <li>{g.level}</li>
        </ul>
        <span className="link-arrow">Brew it</span>
      </Link>
    </motion.article>
  );
}

const fmt = (s: number) => (s >= 3600 ? `${Math.floor(s / 3600)}h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}m` : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`);

/**
 * Follow-along brew timer. The ring sweeps continuously (06 slow in/out per step), the active step
 * snaps forward (09), and the water level in the cup steps between poses at each pour (04).
 */
export function BrewTimer({ g }: { g: Guide }) {
  const total = g.steps[g.steps.length - 1].at + (g.slug === "espresso" ? 0 : 20);
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const last = useRef<number | null>(null);
  const done = t >= total;

  useEffect(() => {
    if (!running) return;
    let id = 0;
    const tick = (now: number) => {
      if (last.current != null) {
        const dt = ((now - last.current) / 1000) * speed;
        setT((v) => Math.min(total, v + dt));
      }
      last.current = now;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(id);
      last.current = null;
    };
  }, [running, speed, total]);
  useEffect(() => {
    if (done) setRunning(false);
  }, [done]);

  let idx = 0;
  g.steps.forEach((s, i) => { if (t >= s.at) idx = i; });
  const step = g.steps[idx];
  const maxPour = Math.max(...g.steps.map((s) => s.pour ?? 0)) || 1;
  const fill = ((running || t > 0 ? step.pour ?? 0 : 0) / maxPour) * 0.85;
  const C = 2 * Math.PI * 92;
  const isLong = g.slug === "cold-brew";

  return (
    <div className="timer">
      <div className="timer-dial">
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="110" cy="110" r="92" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="14" />
          {g.steps.map((s, i) => {
            const a = (s.at / total) * Math.PI * 2 - Math.PI / 2;
            return <circle key={i} cx={110 + Math.cos(a) * 92} cy={110 + Math.sin(a) * 92} r="5" fill={i <= idx && (t > 0) ? INK.blue : PAPER} stroke={INKC} strokeWidth="2" />;
          })}
          <circle cx="110" cy="110" r="92" fill="none" stroke={INK.orange} strokeWidth="14" strokeDasharray={C} strokeDashoffset={C * (1 - t / total)} transform="rotate(-90 110 110)" strokeLinecap="round" style={{ mixBlendMode: "multiply" }} />
          <clipPath id="cup-clip"><rect x="70" y="70" width="80" height="80" rx="10" /></clipPath>
          <g clipPath="url(#cup-clip)">
            <motion.rect x="70" width="80" height="90" fill={INK.bean} animate={{ y: 150 - fill * 80 }} transition={{ type: "spring", stiffness: 120, damping: 14 }} />
          </g>
          <rect x="70" y="70" width="80" height="80" rx="10" fill="none" stroke={INKC} strokeWidth="2.6" />
        </svg>
        <div className="timer-read">
          <b className="mono">{isLong && t > 0 ? `Step ${idx + 1}` : fmt(t)}</b>
          <span className="mono">{step.pour ? `${step.pour} g water` : g.dose}</span>
        </div>
      </div>
      <div className="timer-side">
        <AnimatePresence mode="wait">
          <motion.div key={done ? "done" : idx} className="timer-step" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
            <p className="kicker mono">{done ? "Finished" : `Step ${idx + 1} of ${g.steps.length}${isLong ? "" : ` · at ${fmt(step.at)}`}`}</p>
            <h3>{done ? "Enjoy your coffee." : step.title}</h3>
            <p>{done ? "Taste it, then tweak one thing next time: grind, ratio or time." : step.text}</p>
          </motion.div>
        </AnimatePresence>
        <div className="row-btns">
          <motion.button className="btn" whileTap={{ scaleY: 0.85, scaleX: 1.06 }} onClick={() => { if (done) setT(0); setRunning((r) => !r || done); }}>
            {running ? "Pause" : t > 0 && !done ? "Resume" : done ? "Brew again" : "Start brewing"}
          </motion.button>
          <button className="btn ghost" onClick={() => { setRunning(false); setT(0); }} disabled={t === 0}>Reset</button>
          {isLong ? (
            <button className="chip" onClick={() => setSpeed((s) => (s === 1 ? 4 : 1))} aria-pressed={speed > 1}>{speed > 1 ? "Normal speed" : "Fast-forward"}</button>
          ) : (
            <button className="chip" onClick={() => setSpeed((s) => (s === 1 ? 4 : 1))} aria-pressed={speed > 1}>{speed > 1 ? "1× speed" : "4× preview"}</button>
          )}
        </div>
        <ol className="step-list">
          {g.steps.map((s, i) => (
            <li key={i} className={i === idx && t > 0 ? "on" : i < idx ? "past" : ""}>
              <span className="mono">{isLong ? `0${i + 1}` : fmt(s.at)}</span>
              <b>{s.title}</b>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
