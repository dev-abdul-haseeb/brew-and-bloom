"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { burst } from "@/lib/fx";

export function QtyStepper({ value, onChange, min = 1, max = 10, small = false }: { value: number; onChange: (n: number) => void; min?: number; max?: number; small?: boolean }) {
  return (
    <div className={`qty ${small ? "sm" : ""}`} role="group" aria-label="Quantity">
      <motion.button whileTap={{ scale: 0.8 }} onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease quantity" disabled={value <= min && min > 0}>−</motion.button>
      <AnimatePresence mode="popLayout" initial={false}>
        {/* 09 snappy timing: the number flips in fast */}
        <motion.span key={value} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }} transition={{ duration: 0.16 }} aria-live="polite">
          {value}
        </motion.span>
      </AnimatePresence>
      <motion.button whileTap={{ scale: 0.8 }} onClick={() => onChange(Math.min(max, value + 1))} aria-label="Increase quantity" disabled={value >= max}>+</motion.button>
    </div>
  );
}

/** Segmented picker with an ink block that snaps between options (09 snappy timing). */
export function Segmented({ label, options, value, onChange, sub }: { label: string; options: string[]; value: string; onChange: (v: string) => void; sub?: (o: string) => ReactNode }) {
  const id = useId();
  return (
    <fieldset className="seg">
      <legend className="mono">{label}</legend>
      <div className="seg-row">
        {options.map((o) => (
          <button key={o} type="button" className={value === o ? "on" : ""} aria-pressed={value === o} onClick={() => onChange(o)}>
            {value === o && <motion.span layoutId={`seg-${id}`} className="seg-ink" transition={{ type: "spring", stiffness: 800, damping: 40 }} />}
            <span>{o}{sub && <small>{sub(o)}</small>}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Save toggle — a bean that pops and over-reacts (10). */
export function SaveButton({ on, onToggle, label }: { on: boolean; onToggle: () => void; label: string }) {
  return (
    <motion.button
      className={`save ${on ? "on" : ""}`}
      aria-pressed={on}
      aria-label={on ? `Remove ${label} from saved` : `Save ${label}`}
      whileTap={{ scale: 0.7 }}
      onClick={(e) => {
        if (!on) {
          const r = e.currentTarget.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + r.height / 2, 9, 46, 10);
        }
        onToggle();
      }}
    >
      <motion.svg viewBox="0 0 24 24" key={String(on)} initial={{ scale: on ? 0.3 : 1, rotate: on ? -40 : 0 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 500, damping: 10 }}>
        <path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.2 3.1 4 7 4c2.2 0 3.7 1.3 5 3 1.3-1.7 2.8-3 5-3 3.9 0 6.2 4.2 4.6 7.8C19.5 16.4 12 21 12 21Z" />
      </motion.svg>
    </motion.button>
  );
}

export function Accordion({ items, defaultOpen = -1 }: { items: { q: string; a: ReactNode }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="acc">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div key={i} className={`acc-item ${on ? "on" : ""}`}>
            <h3>
              <button className="acc-q" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                <span>{it.q}</span>
                <span className="acc-ic" aria-hidden="true"><motion.i animate={{ rotate: on ? 45 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}>+</motion.i></span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div className="acc-a" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.65, 0.05, 0.36, 1] }}>
                  <div>{it.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/** Taste meter: five dots fill in with slow-in/slow-out (06). */
export function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div className="meter">
      <span className="mono">{label}</span>
      <div className="meter-dots" aria-label={`${label} ${value} out of 5`} role="img">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.i key={i} initial={{ scale: 0 }} whileInView={{ scale: i < value ? 1 : 0.45 }} viewport={{ once: true }} className={i < value ? "on" : ""} transition={{ delay: i * 0.08, type: "spring", stiffness: 420, damping: 14 }} />
        ))}
      </div>
    </div>
  );
}
