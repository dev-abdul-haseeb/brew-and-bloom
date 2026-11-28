/* Shared motion helpers — Web Animations API for fire-and-forget particles. */

/** A coffee bean drawn on a 24×24 grid: an oval with the centre crease. */
export const BEAN = `<ellipse cx="12" cy="12" rx="8" ry="11"/><path d="M12 1.5c-3 4-3 6 0 10.5s3 6.5 0 10.5" fill="none" stroke="#1d1410" stroke-width="1.6" stroke-linecap="round"/>`;
const COLORS = ["#ff6c2f", "#2f4fd0", "#6d3b22", "#ff5fa2", "#ffcf3a"];

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 10 · Exaggerated feedback — beans spray out and fall on curved paths (07 arcs). */
export function burst(x: number, y: number, n = 12, spread = 80, size = 14) {
  if (prefersReduced()) return;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("span");
    el.className = "burst";
    const s = size * (0.6 + Math.random() * 0.8);
    el.style.width = el.style.height = `${s}px`;
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="${COLORS[i % COLORS.length]}">${BEAN}</svg>`;
    document.body.appendChild(el);
    const a = (Math.PI * 2 * i) / n + Math.random() * 0.5;
    const d = spread * (0.6 + Math.random() * 0.7);
    const dx = Math.cos(a) * d;
    const dy = Math.sin(a) * d;
    el.animate(
      [
        { transform: `translate(${x}px, ${y}px) scale(0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x + dx * 0.8}px, ${y + dy * 0.8 - 24}px) scale(1.15) rotate(160deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${x + dx}px, ${y + dy + 50}px) scale(0.2) rotate(300deg)`, opacity: 0 },
      ],
      { duration: 800 + Math.random() * 300, easing: "cubic-bezier(.16,1,.3,1)" }
    ).onfinish = () => el.remove();
  }
}

/** 07 · Arcs — X travels evenly while Y rises then falls, so the bean flies a parabola into the bag. */
export function flyTo(from: Element, to: Element, color: string): Promise<void> {
  return new Promise((resolve) => {
    const a = from.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    const x0 = a.left + a.width / 2;
    const y0 = a.top + a.height / 2;
    const dx = b.left + b.width / 2 - x0;
    const dy = b.top + b.height / 2 - y0;
    const outer = document.createElement("div");
    outer.className = "fly";
    outer.style.left = `${x0}px`;
    outer.style.top = `${y0}px`;
    outer.innerHTML = `<div class="fly-dot"><svg viewBox="0 0 24 24" fill="${color}">${BEAN}</svg></div>`;
    document.body.appendChild(outer);
    const inner = outer.firstElementChild as HTMLElement;
    const D = prefersReduced() ? 1 : 850;
    outer.animate([{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)` }], { duration: D, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" });
    const peak = Math.min(0, dy) - 160;
    inner.animate(
      [
        { transform: "translateY(0) scale(1) rotate(0deg)", easing: "cubic-bezier(.2,.7,.4,1)" },
        { transform: `translateY(${peak}px) scale(1.6) rotate(200deg)`, offset: 0.42, easing: "cubic-bezier(.6,0,.8,.3)" },
        { transform: `translateY(${dy}px) scale(.5, .8) rotate(400deg)` },
      ],
      { duration: D, fill: "forwards" }
    ).onfinish = () => {
      outer.remove();
      resolve();
    };
  });
}

export const money = (n: number) => `$${n.toFixed(2).replace(/\.00$/, "")}`;
