import { cloneElement, useId, type ReactElement, type SVGProps } from "react";
import { INK } from "@/lib/site";
import { ROAST_LEVEL, type Product } from "@/lib/products";

export const INKC = "#1d1410";
export const PAPER = "#f6f0e2";

/** Riso print: the colour layer is offset a few px from the ink outline, like two drums out of register. */
export function R({ children, fill, off = [4, 3] }: { children: ReactElement<SVGProps<SVGElement>>; fill: string; off?: [number, number] }) {
  return (
    <>
      <g transform={`translate(${off[0]} ${off[1]})`} className="riso-fill">
        {cloneElement(children, { fill, stroke: "none" })}
      </g>
      {cloneElement(children, { fill: "none", stroke: INKC, strokeWidth: 2.4, strokeLinejoin: "round", strokeLinecap: "round" })}
    </>
  );
}

function zigTop(x0: number, x1: number, yTop: number, yLow: number, n: number) {
  const w = (x1 - x0) / n;
  let d = `M${x0} ${yLow + 18} L${x0} ${yLow}`;
  for (let i = 0; i < n; i++) d += ` L${x0 + w * i + w / 2} ${yTop} L${x0 + w * (i + 1)} ${yLow}`;
  return d + ` L${x1} ${yLow + 18} Z`;
}

const wrap = (name: string, max = 11) => {
  const out: string[] = [];
  for (const w of name.split(" ")) {
    const last = out[out.length - 1];
    if (last && (last + " " + w).length <= max) out[out.length - 1] = last + " " + w;
    else out.push(w);
  }
  return out.slice(0, 3);
};

function Motif({ i, a, b }: { i: number; a: string; b: string }) {
  switch (i % 4) {
    case 0:
      return (
        <g className="riso-fill">
          <circle cx="88" cy="128" r="22" fill={a} />
          <circle cx="112" cy="128" r="22" fill={b} />
        </g>
      );
    case 1:
      return (
        <g>
          <g className="riso-fill">
            <circle cx="100" cy="138" r="24" fill={a} />
          </g>
          {Array.from({ length: 9 }, (_, k) => {
            const ang = Math.PI + (Math.PI * k) / 8;
            return <line key={k} x1={100 + Math.cos(ang) * 30} y1={138 + Math.sin(ang) * 30} x2={100 + Math.cos(ang) * 40} y2={138 + Math.sin(ang) * 40} stroke={b} strokeWidth="4" strokeLinecap="round" className="riso-fill" />;
          })}
        </g>
      );
    case 2:
      return (
        <g className="riso-fill">
          <rect x="66" y="104" width="68" height="46" fill={a} />
          {[0, 1, 2, 3].map((k) => <rect key={k} x="62" y={108 + k * 11} width="76" height="5" fill={b} />)}
        </g>
      );
    default:
      return (
        <g className="riso-fill">
          <path d="M58 150 Q79 108 100 132 T142 120 V150 Z" fill={a} />
          <path d="M58 150 Q79 126 100 142 T142 132 V150 Z" fill={b} />
        </g>
      );
  }
}

export function Bag({ p, title = true }: { p: Product; title?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const a = INK[p.inks[0]];
  const b = INK[p.inks[1]];
  const body = "M30 44 L170 44 L178 238 Q179 250 166 250 L34 250 Q21 250 22 238 Z";
  const lvl = p.roast ? ROAST_LEVEL[p.roast] : 0;
  const lines = wrap(p.name);
  return (
    <svg viewBox="0 0 200 262" className="art bag" role={title ? "img" : undefined} aria-label={title ? `${p.name} coffee bag` : undefined} aria-hidden={title ? undefined : true}>
      <defs>
        <pattern id={`ht${uid}`} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.15" fill={INKC} />
        </pattern>
        <clipPath id={`cb${uid}`}>
          <path d={body} transform="translate(4 3)" />
        </clipPath>
        <clipPath id={`cl${uid}`}>
          <rect x="52" y="96" width="96" height="116" />
        </clipPath>
      </defs>
      <R fill={a}><path d={zigTop(30, 170, 18, 28, 10)} /></R>
      <R fill={a}><path d={body} /></R>
      {/* halftone shading gives the pouch its roundness */}
      <g clipPath={`url(#cb${uid})`} opacity=".28">
        <rect x="18" y="40" width="34" height="220" fill={`url(#ht${uid})`} />
        <rect x="160" y="40" width="24" height="220" fill={`url(#ht${uid})`} />
      </g>
      <line x1="30" y1="52" x2="170" y2="52" stroke={INKC} strokeWidth="2.4" strokeDasharray="2 5" />
      <circle cx="150" cy="70" r="7" fill={PAPER} stroke={INKC} strokeWidth="2.4" />
      <circle cx="150" cy="70" r="2.4" fill={INKC} />
      {/* label */}
      <rect x="50" y="92" width="100" height="124" rx="2" fill={PAPER} stroke={INKC} strokeWidth="2.4" />
      <g clipPath={`url(#cl${uid})`}>
        <Motif i={p.no} a={a} b={b} />
      </g>
      <text x="100" y="100" textAnchor="middle" className="bag-no">No.{p.no}</text>
      {lines.map((l, i) => (
        <text key={i} x="100" y={170 + i * 15 - (lines.length - 1) * 4} textAnchor="middle" className="bag-name">
          {l.toUpperCase()}
        </text>
      ))}
      <text x="100" y="207" textAnchor="middle" className="bag-meta">
        {p.origin ? p.origin.split(" + ")[0].toUpperCase() : "BREW & BLOOM"}
      </text>
      {lvl > 0 && [0, 1, 2].map((k) => <circle key={k} cx={130 + k * 7} cy="98" r="2.4" fill={k < lvl ? INKC : "none"} stroke={INKC} strokeWidth="1.2" />)}
      <path d="M40 250 L52 238 M160 250 L148 238" stroke={INKC} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function Gear({ p }: { p: Product }) {
  const a = INK[p.inks[0]];
  const b = INK[p.inks[1]];
  let inner: ReactElement;
  switch (p.kind) {
    case "dripper":
      inner = (
        <>
          <R fill={b}><path d="M58 190 H142 L134 240 Q132 250 122 250 H78 Q68 250 66 240 Z" /></R>
          <line x1="100" y1="174" x2="100" y2="196" stroke={INK.bean} strokeWidth="4" strokeLinecap="round" className="drip-line" />
          <R fill={a}><ellipse cx="100" cy="176" rx="50" ry="8" /></R>
          <path d="M156 92 Q192 92 188 124 Q184 152 146 148" fill="none" stroke={INKC} strokeWidth="10" strokeLinecap="round" />
          <path d="M160 95 Q194 95 190 127 Q186 155 150 151" fill="none" stroke={a} strokeWidth="5" strokeLinecap="round" className="riso-fill" />
          <R fill={a}><path d="M36 70 H164 L126 170 H74 Z" /></R>
          {[0, 1, 2, 3].map((k) => <line key={k} x1={66 + k * 22} y1="80" x2={86 + k * 9.5} y2="162" stroke={INKC} strokeWidth="1.6" opacity=".55" />)}
          <R fill={PAPER}><rect x="30" y="60" width="140" height="14" rx="5" /></R>
        </>
      );
      break;
    case "kettle":
      inner = (
        <>
          <path d="M66 222 C34 222 38 160 34 120 C32 100 28 88 16 78" fill="none" stroke={INKC} strokeWidth="9" strokeLinecap="round" />
          <path d="M70 226 C38 226 42 164 38 124 C36 104 32 92 20 82" fill="none" stroke={a} strokeWidth="5" strokeLinecap="round" className="riso-fill" />
          <path d="M174 116 Q200 116 198 156 Q196 194 174 200" fill="none" stroke={INKC} strokeWidth="10" strokeLinecap="round" />
          <R fill={a}><path d="M64 124 Q64 96 92 96 H146 Q174 96 174 124 V222 Q174 242 154 242 H84 Q64 242 64 222 Z" /></R>
          <R fill={b}><rect x="88" y="84" width="64" height="14" rx="4" /></R>
          <R fill={b}><circle cx="120" cy="74" r="7" /></R>
          <circle cx="146" cy="74" r="10" fill={PAPER} stroke={INKC} strokeWidth="2.4" />
          <line x1="146" y1="74" x2="151" y2="68" stroke={INK.red} strokeWidth="2" strokeLinecap="round" />
        </>
      );
      break;
    case "grinder":
      inner = (
        <>
          <path d="M100 78 V54 L158 40" fill="none" stroke={INKC} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <R fill={b}><ellipse cx="164" cy="40" rx="11" ry="13" /></R>
          <R fill={PAPER}><rect x="76" y="74" width="48" height="16" rx="4" /></R>
          <R fill={a}><rect x="70" y="90" width="60" height="152" rx="10" /></R>
          <R fill={b}><rect x="66" y="152" width="68" height="18" rx="3" /></R>
          {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={80 + k * 8} y1="200" x2={80 + k * 8} y2="234" stroke={INKC} strokeWidth="1.6" opacity=".5" />)}
        </>
      );
      break;
    case "filters":
      inner = (
        <>
          {[[-14, -10, b], [0, 0, PAPER], [14, 10, a]].map(([dx, dy, f], k) => (
            <g key={k} transform={`translate(${dx} ${dy})`}>
              <R fill={f as string}><path d="M72 230 L40 110 Q100 84 160 110 L128 230 Z" /></R>
            </g>
          ))}
          <R fill={INK.yellow}><rect x="46" y="160" width="122" height="34" /></R>
          <text x="107" y="184" textAnchor="middle" className="bag-name">×100</text>
        </>
      );
      break;
    case "mug":
      inner = (
        <>
          {[78, 100, 122].map((x, k) => <path key={k} className={`steam s${k}`} d={`M${x} 92 q-8 -12 0 -24 t0 -24`} fill="none" stroke={INKC} strokeWidth="2.4" strokeLinecap="round" />)}
          <path d="M150 132 Q186 132 186 164 Q186 196 150 196" fill="none" stroke={INKC} strokeWidth="11" strokeLinecap="round" />
          <R fill={a}><path d="M46 104 H154 V214 Q154 240 128 240 H72 Q46 240 46 214 Z" /></R>
          <g className="riso-fill">
            <circle cx="90" cy="170" r="20" fill={b} />
            <circle cx="110" cy="170" r="20" fill={PAPER} opacity=".9" />
          </g>
          <ellipse cx="100" cy="106" rx="52" ry="7" fill={INK.bean} stroke={INKC} strokeWidth="2.4" />
        </>
      );
      break;
    default:
      inner = (
        <>
          <path d="M66 112 Q66 40 100 40 Q134 40 134 112" fill="none" stroke={b} strokeWidth="8" className="riso-fill" transform="translate(4 3)" />
          <path d="M66 112 Q66 40 100 40 Q134 40 134 112" fill="none" stroke={INKC} strokeWidth="2.4" />
          <R fill={PAPER}><path d="M36 104 H164 L174 250 H26 Z" /></R>
          <g className="riso-fill">
            <circle cx="88" cy="176" r="34" fill={a} />
            <circle cx="114" cy="176" r="34" fill={b} />
          </g>
          <text x="100" y="236" textAnchor="middle" className="bag-meta">BREW &amp; BLOOM</text>
        </>
      );
  }
  return (
    <svg viewBox="0 0 200 262" className={`art gear ${p.kind}`} role="img" aria-label={p.name}>
      {inner}
    </svg>
  );
}

export function ProductArt({ p }: { p: Product }) {
  return p.kind === "bag" ? <Bag p={p} /> : <Gear p={p} />;
}

/** Printer's registration mark. */
export function Reg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`reg ${className}`} aria-hidden="true">
      <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M12 0V24M0 12H24" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Bean({ fill = INK.bean, className = "" }: { fill?: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`bean ${className}`} aria-hidden="true">
      <ellipse cx="12" cy="12" rx="8" ry="11" fill={fill} />
      <path d="M12 1.5c-3 4-3 6 0 10.5s3 6.5 0 10.5" fill="none" stroke={INKC} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Circular rubber stamp with rotating text. */
export function Stamp({ text, className = "", inner = "B&B" }: { text: string; className?: string; inner?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 120" className={`stamp ${className}`} aria-hidden="true">
      <defs>
        <path id={`c${id}`} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="2" />
      <g className="stamp-spin">
        <text className="stamp-t">
          <textPath href={`#c${id}`} textLength="272" lengthAdjust="spacing">{text}</textPath>
        </text>
      </g>
      <text x="60" y="67" textAnchor="middle" className="stamp-i">{inner}</text>
    </svg>
  );
}
