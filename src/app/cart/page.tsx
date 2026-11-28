import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { CartPageView } from "@/components/Checkout";

export const metadata: Metadata = { title: "Your Bag", robots: { index: false, follow: true }, alternates: { canonical: "/cart/" } };

export default function CartPage() {
  return (
    <section className="section page-top">
      <Crumbs items={[{ href: "/", label: "Home" }, { label: "Bag" }]} />
      <h1 className="ph-h small">Your bag</h1>
      <CartPageView />
    </section>
  );
}
