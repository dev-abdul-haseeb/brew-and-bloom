"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig, motion, stagger, useAnimate, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { CartProvider, useCart } from "@/lib/cart";
import { NAV } from "@/lib/site";
import { Bean, Reg } from "./Art";

/* ---------- Providers: smooth scroll + motion prefs + bag ---------- */
let lenisRef: Lenis | null = null;

export function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -90 } });
    lenisRef = lenis;
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisRef = null;
    };
  }, []);
  useEffect(() => {
    lenisRef?.scrollTo(0, { immediate: true });
  }, [pathname]);
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>{children}</CartProvider>
    </MotionConfig>
  );
}

export function Logo() {
  return (
    <span className="logo-mark">
      Brew<i>&amp;</i>Bloom
    </span>
  );
}

/* ---------- Nav ---------- */
export function Nav() {
  const { count, cartRef, setOpen } = useCart();
  const pathname = usePathname();
  const [hover, setHover] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [scope, run] = useAnimate();
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("locked");
    lenisRef?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("locked");
      lenisRef?.start();
    };
  }, [menu]);
  // Tapping a link to the page you're already on doesn't change the pathname, so every link closes the menu itself.
  const closeMenu = () => setMenu(false);
  useEffect(() => {
    if (menu && scope.current) {
      // 02 anticipation + 07 arcs: links dip, then swing up into place on a curve
      run(".m-link", { opacity: [0, 1], y: [70, 10, 0], x: [-30, 0, 0], rotate: [-6, 1.5, 0] }, { duration: 0.6, delay: stagger(0.05, { startDelay: 0.15 }), ease: [0.16, 1, 0.3, 1] });
    }
  }, [menu, run, scope]);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <motion.header className="nav" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: pathname === "/" ? 1.2 : 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
        <Link className="logo" href="/" aria-label="Brew & Bloom home" onClick={closeMenu}>
          <Logo />
        </Link>
        <nav className="links" aria-label="Main" onMouseLeave={() => setHover(null)}>
          {NAV.map((n) => {
            const active = isActive(n.href);
            return (
              <Link key={n.href} href={n.href} onMouseEnter={() => setHover(n.href)} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>
                {/* 09 snappy timing — a stiff spring snaps the ink block between links */}
                {hover === n.href && <motion.span layoutId="navpill" className="nav-pill" transition={{ type: "spring", stiffness: 900, damping: 40 }} />}
                <span>{n.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="nav-r">
          <button className="cart" ref={cartRef} onClick={() => { setMenu(false); setOpen(true); }} aria-label={`Open bag, ${count} items`}>
            <span className="cart-t">Bag</span>
            <motion.span key={count} className="badge" initial={{ scale: count ? 0.2 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 600, damping: 12 }}>{count}</motion.span>
          </button>
          <button className={`burger ${menu ? "x" : ""}`} onClick={() => setMenu((m) => !m)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}>
            <i /><i />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div ref={scope} className="m-menu" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.55, ease: [0.65, 0.05, 0.36, 1] }}>
            <nav aria-label="Mobile">
              {NAV.map((n, i) => (
                <Link key={n.href} href={n.href} className={`m-link ${isActive(n.href) ? "active" : ""}`} onClick={closeMenu}>
                  <small className="mono">0{i + 1}</small>{n.label}
                </Link>
              ))}
              <Link href="/cart/" className="m-link" onClick={closeMenu}><small className="mono">08</small>Bag ({count})</Link>
            </nav>
            <p className="m-foot mono">Roasted every Tuesday · Free shipping over $40</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Section head (06 slow in / slow out) ---------- */
export function SectionHead({ no, kicker, title, hint, as = "h2", action }: { no?: string; kicker: string; title: ReactNode; hint?: string; as?: "h1" | "h2"; action?: ReactNode }) {
  const H = as;
  return (
    <motion.div className="head" initial={{ opacity: 0, y: 46 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.95, ease: [0.65, 0.05, 0.36, 1] }}>
      <div className="head-l">
        <p className="kicker mono">{no && <b>{no}</b>}{kicker}</p>
        <H className="h2">{title}</H>
        {hint && <p className="hint">{hint}</p>}
      </div>
      {action}
    </motion.div>
  );
}

export function Reveal({ children, delay = 0, className = "", y = 46 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: [0.65, 0.05, 0.36, 1], delay }}>
      {children}
    </motion.div>
  );
}

/* ---------- Ticker ---------- */
export function Marquee({ items, variant = "", reverse = false }: { items: string[]; variant?: string; reverse?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`marquee ${variant}`} aria-hidden="true">
      <div className={`track-m ${reverse ? "rev" : ""}`}>
        {row.map((t, i) => (
          <span key={i}>{t}<Bean fill="currentColor" /></span>
        ))}
      </div>
    </div>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="crumbs mono" aria-label="Breadcrumb">
      <ol>
        {items.map((c, i) => (
          <li key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function Toast() {
  const { toast, setOpen } = useCart();
  return (
    <AnimatePresence>
      {toast && (
        <motion.button className="toast" role="status" onClick={() => setOpen(true)} initial={{ y: 90, x: "-50%", rotate: -4, opacity: 0 }} animate={{ y: 0, x: "-50%", rotate: 0, opacity: 1 }} exit={{ y: 90, x: "-50%", opacity: 0 }} transition={{ type: "spring", stiffness: 520, damping: 22 }}>
          <span className="mono">Added</span>
          <b>{toast}</b>
          <u>View bag</u>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ---------- Cursor: a small ink dot that stretches with speed (01 squash & stretch, 05 follow through) ---------- */
export function Cursor() {
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 600, damping: 32, mass: 0.5 });
  const y = useSpring(my, { stiffness: 600, damping: 32, mass: 0.5 });
  const vx = useVelocity(x);
  const vy = useVelocity(y);
  const speed = useTransform(() => Math.min(1, Math.hypot(vx.get(), vy.get()) / 2600));
  const scaleX = useTransform(speed, [0, 1], [1, 1.9]);
  const scaleY = useTransform(speed, [0, 1], [1, 0.55]);
  const rotate = useTransform(() => (Math.atan2(vy.get(), vx.get()) * 180) / Math.PI);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setOn(true);
    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setHot(!!(e.target as Element).closest?.("a, button, [data-hot], input, select, label, textarea"));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);
  if (!on) return null;
  return (
    <motion.div className="cursor" style={{ x, y }} aria-hidden="true">
      <motion.span className="cursor-dot" style={{ rotate, scaleX, scaleY }} animate={{ width: hot ? 30 : 10, height: hot ? 30 : 10 }} transition={{ type: "spring", stiffness: 500, damping: 22 }} />
    </motion.div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="f-top">
        <p className="f-claim">Coffee worth<br />getting up for.</p>
        <div className="f-cols">
          <div><b className="mono">Shop</b><Link href="/shop/">All coffee</Link><Link href="/shop/?cat=single-origin">Single origin</Link><Link href="/shop/?cat=espresso">Espresso</Link><Link href="/shop/?cat=gear">Brew gear</Link><Link href="/subscribe/">Subscriptions</Link></div>
          <div><b className="mono">Learn</b><Link href="/brew/">Brew guides</Link><Link href="/brew/pour-over/">Pour-over</Link><Link href="/brew/cold-brew/">Cold brew</Link><Link href="/about/">Our story</Link></div>
          <div><b className="mono">Visit</b><Link href="/cafes/">Our cafés</Link><Link href="/cafes/#foundry-lane">Foundry Lane</Link><Link href="/cafes/#canal-street">Canal Street</Link><Link href="/cafes/#garden-market">Garden Market</Link></div>
          <div><b className="mono">Help</b><Link href="/faq/">FAQ &amp; shipping</Link><Link href="/faq/#returns">Returns</Link><Link href="/cart/">Your bag</Link></div>
        </div>
      </div>
      <p className="f-word" aria-hidden="true">Brew<i>&amp;</i>Bloom</p>
      <div className="f-fine mono">
        <span><Reg /> Printed in two inks</span>
        <span>© 2026 Brew &amp; Bloom Coffee Roasters</span>
        <span>Roast No. 214</span>
      </div>
    </footer>
  );
}
