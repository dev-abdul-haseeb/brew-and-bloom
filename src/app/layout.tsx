import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import { Cursor, Footer, Nav, Providers, Toast } from "@/components/Layout";
import CartDrawer from "@/components/CartDrawer";
import JsonLd from "@/components/JsonLd";
import { CONTACT_EMAIL, OG, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";
import "./pages.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Brew & Bloom — Small-Batch Specialty Coffee Roasters",
    template: "%s | Brew & Bloom Coffee",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["specialty coffee", "coffee roasters", "single origin coffee", "coffee subscription", "espresso beans", "fresh roasted coffee", "pour-over guide", "coffee beans online"],
  authors: [{ name: "Brew & Bloom Coffee Roasters" }],
  creator: "Brew & Bloom Coffee Roasters",
  category: "food & drink",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    title: "Brew & Bloom — Small-Batch Specialty Coffee",
    description: SITE_DESCRIPTION,
    images: [OG],
  },
  twitter: { card: "summary_large_image", title: "Brew & Bloom — Small-Batch Specialty Coffee", description: SITE_DESCRIPTION, images: [OG.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#f3ecdd", colorScheme: "light" };

const orgLd = [
  { "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.svg`, email: CONTACT_EMAIL, description: SITE_DESCRIPTION, foundingDate: "2017" },
  { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Providers>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <Toast />
          <Cursor />
        </Providers>
        <div className="grain" aria-hidden="true" />
        <JsonLd data={orgLd} />
      </body>
    </html>
  );
}
