import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { CheckoutView } from "@/components/Checkout";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: false }, alternates: { canonical: "/checkout/" } };

export default function CheckoutPage() {
  return (
    <section className="section page-top">
      <Crumbs items={[{ href: "/", label: "Home" }, { href: "/cart/", label: "Bag" }, { label: "Checkout" }]} />
      <h1 className="ph-h small">Checkout</h1>
      <CheckoutView />
    </section>
  );
}
