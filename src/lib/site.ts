export const SITE_NAME = "Brew & Bloom";
// Placeholder domain — replace with the real one before deploying (used for canonicals, sitemap, OG).
export const SITE_URL = "https://brew-and-bloom-wine.vercel.app/";
export const SITE_DESCRIPTION =
  "Small-batch specialty coffee roasted every Tuesday. Single origins, espresso blends, brew gear, flexible subscriptions and three neighbourhood cafés.";
export const CONTACT_EMAIL = "hello@brewandbloom.example";
export const FREE_SHIPPING = 40;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop/", label: "Shop" },
  { href: "/subscribe/", label: "Subscribe" },
  { href: "/brew/", label: "Brew guides" },
  { href: "/cafes/", label: "Cafés" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "FAQ" },
];

/** Photos are self-hosted in /public/images so they never depend on a third-party CDN. */
export const img = (id: string) => `/images/${id}.jpg`;

export const PHOTOS = {
  pourover: "1442512595331-e89e73853f31",
  beans: "1442550528053-c431ecb55509",
  beansFlat: "1447933601403-0c6688de566e",
  counter: "1453614512568-c4024d13c247",
  iced: "1461023058943-07fcbe16d735",
  cheers: "1495474472287-4d71bcdd2085",
  cupsCircle: "1498804103079-a6351b050096",
  latteArt: "1507133750040-4a8f57021571",
  portafilters: "1511920170033-f8396924c348",
  blackTop: "1514432324607-a09d9b4aefdd",
  glassSun: "1521302080334-4bebac2763a6",
  roasting: "1525088553748-01d6e210e00b",
  cafe: "1554118811-1e0d58224f24",
  espresso: "1610889556528-9a770e32642f",
  icedLatte: "1517701604599-bb29b565090c",
} as const;

export const OG = { url: "/og.png", width: 1200, height: 630, alt: "Brew & Bloom — small-batch coffee roasters" };

/** Riso ink palette — every colour on the site is one of these "drums". */
export const INK = {
  orange: "#ff6c2f",
  blue: "#2f4fd0",
  pink: "#ff5fa2",
  yellow: "#ffcf3a",
  green: "#00a463",
  teal: "#00838a",
  red: "#f04e45",
  violet: "#7a5bb0",
  bean: "#6d3b22",
} as const;
export type InkName = keyof typeof INK;
