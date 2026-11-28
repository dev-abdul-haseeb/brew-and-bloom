"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/fx";
import { CATS, PRODUCTS, catLabel, fromPrice, isCoffee, type Cat, type Product, type Roast } from "@/lib/products";
import { INK } from "@/lib/site";
import { ProductArt, Reg } from "./Art";
import { SaveButton } from "./Controls";

export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  const { addProduct, saved, toggleSave } = useCart();
  const artRef = useRef<HTMLDivElement>(null);
  const href = `/shop/${p.slug}/`;
  return (
    <motion.article
      className="card"
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.8, delay: (i % 4) * 0.07, ease: [0.65, 0.05, 0.36, 1] }}
      style={{ ["--a" as string]: INK[p.inks[0]], ["--b" as string]: INK[p.inks[1]] }}
    >
      <Link href={href} className="card-link" aria-label={`${p.name}, from ${money(fromPrice(p))}`}>
        <div className="card-art" ref={artRef}>
          <Reg className="r1" />
          <Reg className="r2" />
          <span className="card-no mono">No.{p.no}</span>
          {p.tag && <span className="tag mono">{p.tag}</span>}
          <div className="card-float"><ProductArt p={p} /></div>
        </div>
      </Link>
      <div className="card-info">
        <div>
          <p className="card-cat mono">{p.origin ? p.origin : catLabel(p.cat)}{p.roast ? ` · ${p.roast} roast` : ""}</p>
          <h3><Link href={href}>{p.name}</Link></h3>
          <p className="card-notes">{p.notes.join(" · ")}</p>
        </div>
        <div className="card-buy">
          <span className="price">{p.sizes.length > 1 && <small>from </small>}{money(fromPrice(p))}</span>
          <div className="card-btns">
            <SaveButton on={saved.includes(p.slug)} onToggle={() => toggleSave(p.slug)} label={p.name} />
            {/* 02 anticipation: the button squashes down before the bean launches */}
            <motion.button className="add" whileTap={{ scaleY: 0.78, scaleX: 1.12 }} onClick={() => addProduct(p, p.sizes[0].label, p.option?.values[0], 1, artRef.current)} aria-label={`Add ${p.name} to bag`}>
              + Add
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid">
      {items.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
    </div>
  );
}

const ROASTS: (Roast | "all")[] = ["all", "light", "medium", "dark"];
const SORTS = { featured: "Featured", low: "Price: low to high", high: "Price: high to low", az: "Name A–Z" } as const;

export function ShopBrowser() {
  const [cat, setCat] = useState<Cat | "all">("all");
  const [roast, setRoast] = useState<Roast | "all">("all");
  const [sort, setSort] = useState<keyof typeof SORTS>("featured");
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("cat");
    if (q && CATS.some((c) => c.id === q)) setCat(q as Cat);
  }, []);

  const pick = (c: Cat | "all", el?: HTMLElement) => {
    setCat(c);
    if (c === "gear" || c === "merch") setRoast("all");
    const url = c === "all" ? "/shop/" : `/shop/?cat=${c}`;
    window.history.replaceState(null, "", url);
    // keep the chosen tab in view on narrow screens
    const row = tabsRef.current;
    if (el && row) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  };

  const items = useMemo(() => {
    let list = PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) && (roast === "all" || p.roast === roast));
    if (sort === "low") list = [...list].sort((a, b) => fromPrice(a) - fromPrice(b));
    if (sort === "high") list = [...list].sort((a, b) => fromPrice(b) - fromPrice(a));
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [cat, roast, sort]);

  const coffeeView = cat !== "gear" && cat !== "merch";

  return (
    <div className="shop">
      <div className="toolbar">
        <div className="tabs" ref={tabsRef} role="tablist" aria-label="Category">
          {CATS.map((c) => (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className={`tab ${cat === c.id ? "on" : ""}`} onClick={(e) => pick(c.id, e.currentTarget)}>
              {cat === c.id && <motion.span layoutId="tab-ink" className="tab-ink" transition={{ type: "spring", stiffness: 700, damping: 38 }} />}
              <span>{c.label}</span>
            </button>
          ))}
        </div>
        <div className="tool-r">
          {coffeeView && (
            <div className="roasts" role="group" aria-label="Roast level">
              {ROASTS.map((r) => (
                <button key={r} className={`chip ${roast === r ? "on" : ""}`} aria-pressed={roast === r} onClick={() => setRoast(r)}>
                  {r === "all" ? "Any roast" : r}
                </button>
              ))}
            </div>
          )}
          <label className="sort mono">
            <span className="sr-only">Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof SORTS)}>
              {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
        </div>
      </div>
      <p className="count mono" aria-live="polite">{items.length} {items.length === 1 ? "item" : "items"}{coffeeView && items.some(isCoffee) ? " · roasted to order" : ""}</p>
      <motion.div className="grid" layout>
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
        </AnimatePresence>
      </motion.div>
      {items.length === 0 && (
        <div className="empty">
          <p>Nothing roasted like that right now.</p>
          <button className="btn ghost" onClick={() => { setRoast("all"); pick("all"); }}>Show everything</button>
        </div>
      )}
    </div>
  );
}
