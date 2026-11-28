"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { SUB_SLUG, useCart, type Line } from "@/lib/cart";
import { money } from "@/lib/fx";
import { getProduct, PRODUCTS } from "@/lib/products";
import { FREE_SHIPPING } from "@/lib/site";
import { ProductArt } from "./Art";
import { QtyStepper } from "./Controls";

export function lineName(l: Line) {
  return l.slug === SUB_SLUG ? "Coffee subscription" : getProduct(l.slug)?.name ?? l.slug;
}

export function LineThumb({ l }: { l: Line }) {
  const p = l.slug === SUB_SLUG ? getProduct("morning-bloom")! : getProduct(l.slug);
  if (!p) return null;
  return (
    <div className="thumb">
      <ProductArt p={p} />
      {l.slug === SUB_SLUG && <span className="thumb-tag mono">Sub</span>}
    </div>
  );
}

/** Free-shipping progress bar that eases in and out (06). */
export function ShipBar({ subtotal }: { subtotal: number }) {
  const left = Math.max(0, FREE_SHIPPING - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING) * 100);
  return (
    <div className="shipbar">
      <p className="mono">{left > 0 ? <>Add <b>{money(left)}</b> for free shipping</> : <>Free shipping unlocked ✓</>}</p>
      <div className="shipbar-track"><motion.i animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: [0.65, 0.05, 0.36, 1] }} /></div>
    </div>
  );
}

export default function CartDrawer() {
  const { open, setOpen, lines, subtotal, setQty, remove, count, addProduct } = useCart();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("locked");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("locked");
    };
  }, [open, setOpen]);
  const suggest = PRODUCTS.filter((p) => p.cat === "gear" && !lines.some((l) => l.slug === p.slug)).slice(0, 1)[0];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="scrim" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Your bag"
            data-lenis-prevent
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            // 05 follow through: the drawer overshoots a touch and settles
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <header className="drawer-h">
              <h2>Your bag <sup className="mono">{count}</sup></h2>
              <button className="x-btn" onClick={() => setOpen(false)} aria-label="Close bag">×</button>
            </header>
            <ShipBar subtotal={subtotal} />
            {lines.length === 0 ? (
              <div className="drawer-empty">
                <p>Your bag is empty. It smells faintly of coffee, though.</p>
                <Link className="btn" href="/shop/" onClick={() => setOpen(false)}>Shop coffee</Link>
              </div>
            ) : (
              <ul className="lines">
                <AnimatePresence initial={false}>
                  {lines.map((l) => (
                    <motion.li key={l.id} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60, height: 0, marginBottom: 0, paddingBottom: 0 }} transition={{ duration: 0.35 }}>
                      <LineThumb l={l} />
                      <div className="line-i">
                        <b>{lineName(l)}</b>
                        <span className="mono">{l.opt}</span>
                        <div className="line-row">
                          <QtyStepper small value={l.qty} min={0} onChange={(n) => setQty(l.id, n)} />
                          <span className="price">{money(l.price * l.qty)}</span>
                        </div>
                      </div>
                      <button className="rm" onClick={() => remove(l.id)} aria-label={`Remove ${lineName(l)}`}>×</button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
            {lines.length > 0 && suggest && (
              <div className="upsell">
                <span className="mono">Pairs well</span>
                <b>{suggest.name}</b>
                <button className="chip" onClick={(e) => addProduct(suggest, suggest.sizes[0].label, suggest.option?.values[0], 1, e.currentTarget)}>+ {money(suggest.sizes[0].price)}</button>
              </div>
            )}
            {lines.length > 0 && (
              <footer className="drawer-f">
                <div className="sum"><span>Subtotal</span><b>{money(subtotal)}</b></div>
                <Link className="btn big full" href="/checkout/" onClick={() => setOpen(false)}>Checkout</Link>
                <Link className="link-arrow" href="/cart/" onClick={() => setOpen(false)}>View full bag</Link>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
