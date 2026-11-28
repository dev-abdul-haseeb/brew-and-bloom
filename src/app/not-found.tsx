import Link from "next/link";
import { Bean } from "@/components/Art";

export default function NotFound() {
  return (
    <section className="nf">
      <div className="nf-beans" aria-hidden="true">{[0, 1, 2].map((i) => <Bean key={i} className={`nf-b b${i}`} />)}</div>
      <p className="kicker mono"><b>404</b>Page not found</p>
      <h1 className="ph-h">This page spilled.</h1>
      <p>We couldn&apos;t find what you were looking for. Maybe it&apos;s still on the roaster.</p>
      <div className="row-btns">
        <Link className="btn" href="/">Back home</Link>
        <Link className="btn ghost" href="/shop/">Shop coffee</Link>
      </div>
    </section>
  );
}
