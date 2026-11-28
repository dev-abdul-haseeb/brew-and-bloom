"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { animate } from "motion/react";
import { burst, flyTo } from "./fx";
import { getProduct, inkOf, type Product } from "./products";

/** A bag line. `opt` is the chosen size (and grind/colour), `price` is the unit price at the time it was added. */
export interface Line {
  id: string;
  slug: string;
  opt: string;
  qty: number;
  price: number;
}

export const SUB_SLUG = "subscription";

interface CartCtx {
  lines: Line[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  toast: string | null;
  cartRef: RefObject<HTMLButtonElement | null>;
  add: (item: { slug: string; name: string; opt: string; price: number; color?: string }, qty: number, from?: Element | null) => void;
  addProduct: (p: Product, size: string, choice: string | undefined, qty: number, from?: Element | null) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  saved: string[];
  toggleSave: (slug: string) => void;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "bb-bag-v1";
const SAVED = "bb-saved-v1";
const valid = (l: Line) => l && typeof l.price === "number" && (l.slug === SUB_SLUG || !!getProduct(l.slug));

export function CartProvider({ children }: { children: ReactNode }) {
  const cartRef = useRef<HTMLButtonElement | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  // hydrate after mount so server HTML and the first client render match
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines((JSON.parse(raw) as Line[]).filter(valid));
      const sv = localStorage.getItem(SAVED);
      if (sv) setSaved(JSON.parse(sv));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
      localStorage.setItem(SAVED, JSON.stringify(saved));
    } catch {}
  }, [lines, saved, ready]);

  const bump = useCallback(() => {
    const cart = cartRef.current;
    if (!cart) return;
    // 01 squash & stretch + 10 exaggerated feedback: the bag gulps the bean
    animate(cart, { scaleX: [1, 1.5, 0.75, 1.15, 0.96, 1], scaleY: [1, 0.6, 1.4, 0.9, 1.04, 1], y: [0, 0, -8, 0, 0, 0] }, { duration: 0.7, ease: "easeOut" });
    const r = cart.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 12, 64, 12);
  }, []);

  const add: CartCtx["add"] = useCallback(
    (item, qty, from) => {
      const id = `${item.slug}|${item.opt}`;
      const commit = () => {
        setLines((cur) => {
          const i = cur.findIndex((l) => l.id === id);
          if (i === -1) return [...cur, { id, slug: item.slug, opt: item.opt, qty, price: item.price }];
          const next = [...cur];
          next[i] = { ...next[i], qty: Math.min(10, next[i].qty + qty) };
          return next;
        });
        bump();
        setToast(`${item.name} · ${item.opt}`);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setToast(null), 2600);
      };
      if (from && cartRef.current) flyTo(from, cartRef.current, item.color ?? "#6d3b22").then(commit);
      else commit();
    },
    [bump]
  );

  const addProduct: CartCtx["addProduct"] = useCallback(
    (p, size, choice, qty, from) => {
      const s = p.sizes.find((x) => x.label === size) ?? p.sizes[0];
      const opt = [s.label === "One size" ? "" : s.label, choice ?? ""].filter(Boolean).join(" · ") || "One size";
      add({ slug: p.slug, name: p.name, opt, price: s.price, color: inkOf(p.inks[0]) }, qty, from);
    },
    [add]
  );

  const setQty = useCallback((id: string, qty: number) => {
    setLines((cur) => (qty <= 0 ? cur.filter((l) => l.id !== id) : cur.map((l) => (l.id === id ? { ...l, qty: Math.min(10, qty) } : l))));
  }, []);
  const remove = useCallback((id: string) => setLines((cur) => cur.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);
  const toggleSave = useCallback((slug: string) => setSaved((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug])), []);

  const value = useMemo(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.qty * l.price, 0);
    return { lines, count, subtotal, open, setOpen, toast, cartRef, add, addProduct, setQty, remove, clear, saved, toggleSave };
  }, [lines, open, toast, add, addProduct, setQty, remove, clear, saved, toggleSave]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
