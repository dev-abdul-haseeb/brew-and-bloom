"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { CAFES } from "@/lib/content";
import { INK } from "@/lib/site";
import { INKC, PAPER } from "./Art";
import { Photo } from "./Bits";

type Cafe = (typeof CAFES)[number];

function openState(c: Cafe, now: Date) {
  const d = now.getDay();
  const [o, cl] = d === 0 || d === 6 ? c.hours.weekend : c.hours.weekdays;
  const h = now.getHours() + now.getMinutes() / 60;
  return { open: h >= o && h < cl, o, cl };
}

/** Stylised neighbourhood map. Pins drop in with squash (01) and the selected one bounces (10). */
export function CafeMap({ active, onPick }: { active: string; onPick: (s: string) => void }) {
  return (
    <svg viewBox="0 0 100 80" className="cafe-map" role="group" aria-label="Map of our three cafés">
      <rect width="100" height="80" fill={PAPER} />
      <path d="M-5 56 C 20 50 30 66 55 58 S 85 40 105 46" fill="none" stroke={INK.blue} strokeWidth="6" className="riso-fill" opacity=".55" />
      <g stroke={INKC} strokeWidth=".5" opacity=".5">
        {[12, 30, 48, 70, 88].map((x) => <line key={x} x1={x} y1="0" x2={x - 6} y2="80" />)}
        {[14, 32, 70].map((y) => <line key={y} x1="0" y1={y} x2="100" y2={y + 4} />)}
      </g>
      <rect x="66" y="12" width="22" height="16" fill={INK.green} className="riso-fill" opacity=".55" />
      <text x="77" y="33" fontSize="2.6" textAnchor="middle" className="map-t">GARDEN MARKET</text>
      <text x="40" y="66" fontSize="2.6" className="map-t">THE CANAL</text>
      {CAFES.map((c, i) => {
        const on = active === c.slug;
        return (
          <motion.g
            key={c.slug}
            role="button"
            tabIndex={0}
            aria-label={`${c.name}, ${c.address}`}
            onClick={() => onPick(c.slug)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onPick(c.slug))}
            className="pin"
            initial={{ y: -40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 400, damping: 12, delay: 0.2 + i * 0.15 }}
          >
            <motion.g animate={on ? { y: [0, -4, 0, -1.5, 0], scaleY: [1, 1.15, 0.85, 1.05, 1] } : {}} transition={{ duration: 0.7 }} style={{ originX: `${c.pos.x}px`, originY: `${c.pos.y}px` }}>
              <path d={`M${c.pos.x} ${c.pos.y} c-4 -5 -6 -8 -6 -11 a6 6 0 0 1 12 0 c0 3 -2 6 -6 11z`} fill={INK[c.ink as keyof typeof INK]} stroke={INKC} strokeWidth=".8" />
              <circle cx={c.pos.x} cy={c.pos.y - 11} r="2.2" fill={on ? INKC : PAPER} />
            </motion.g>
            <text x={c.pos.x} y={c.pos.y + 5} fontSize="3" textAnchor="middle" className="map-t b">{c.name.toUpperCase()}</text>
          </motion.g>
        );
      })}
    </svg>
  );
}

export default function CafesView() {
  const [active, setActive] = useState<string>(CAFES[0].slug);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(id);
  }, []);
  const pick = (s: string) => {
    setActive(s);
    document.getElementById(s)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="cafes">
      <div className="cafes-map-wrap">
        <CafeMap active={active} onPick={pick} />
      </div>
      <div className="cafe-list">
        {CAFES.map((c, i) => {
          const st = now ? openState(c, now) : null;
          return (
            <motion.article id={c.slug} key={c.slug} className={`cafe ${active === c.slug ? "on" : ""}`} onPointerEnter={() => setActive(c.slug)} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay: i * 0.05 }}>
              <Photo id={c.photo} alt={`${c.name} café`} tone={c.ink === "pink" ? "pink" : c.ink === "blue" ? "blue" : "orange"} ratio="16 / 10" />
              <div className="cafe-i">
                <p className="kicker mono"><b>0{i + 1}</b>{c.kind}</p>
                <h2>{c.name}</h2>
                <p>{c.blurb}</p>
                <dl className="cafe-dl">
                  <div><dt className="mono">Address</dt><dd>{c.address}</dd></div>
                  <div><dt className="mono">Mon–Fri</dt><dd>{c.hours.weekdays[0]}:00 – {c.hours.weekdays[1]}:00</dd></div>
                  <div><dt className="mono">Sat–Sun</dt><dd>{c.hours.weekend[0]}:00 – {c.hours.weekend[1]}:00</dd></div>
                </dl>
                {st && <p className={`open-now mono ${st.open ? "yes" : "no"}`}><i />{st.open ? `Open now · until ${st.cl}:00` : `Closed now · opens ${st.o}:00`}</p>}
                <ul className="feat">{c.features.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
