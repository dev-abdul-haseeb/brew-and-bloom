import { INK, type InkName } from "./site";

export type Cat = "single-origin" | "blends" | "espresso" | "decaf" | "gear" | "merch";
export type Roast = "light" | "medium" | "dark";
export type ArtKind = "bag" | "dripper" | "kettle" | "grinder" | "filters" | "mug" | "tote";

export interface Size {
  label: string;
  price: number;
}
export interface Product {
  slug: string;
  no: number;
  name: string;
  cat: Cat;
  kind: ArtKind;
  sizes: Size[];
  /** a second choice that doesn't change the price (grind, colour) */
  option?: { label: string; values: string[] };
  origin?: string;
  region?: string;
  process?: string;
  altitude?: string;
  varietal?: string;
  roast?: Roast;
  notes: string[];
  profile?: { acidity: number; body: number; sweetness: number };
  blurb: string;
  description: string;
  /** two riso inks the label is printed in */
  inks: [InkName, InkName];
  tag?: string;
  brew?: string[];
}

export const CATS: { id: Cat | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "single-origin", label: "Single origin" },
  { id: "blends", label: "Blends" },
  { id: "espresso", label: "Espresso" },
  { id: "decaf", label: "Decaf" },
  { id: "gear", label: "Brew gear" },
  { id: "merch", label: "Merch" },
];

const GRIND = { label: "Grind", values: ["Whole bean", "Filter", "Espresso", "French press"] };
const bagSizes = (p: number): Size[] => [
  { label: "250 g", price: p },
  { label: "500 g", price: Math.round(p * 1.85) },
  { label: "1 kg", price: Math.round(p * 3.4) },
];
const one = (p: number): Size[] => [{ label: "One size", price: p }];

type CoffeeIn = Omit<Product, "kind" | "sizes" | "option" | "no"> & { price: number };
const coffee = (c: CoffeeIn): Omit<Product, "no"> => {
  const { price, ...rest } = c;
  return { ...rest, kind: "bag", sizes: bagSizes(price), option: GRIND };
};

const LIST: Omit<Product, "no">[] = [
  coffee({
    slug: "guji-hambela", name: "Guji Hambela", cat: "single-origin", origin: "Ethiopia", region: "Guji, Oromia", process: "Washed", altitude: "1,950–2,200 m", varietal: "Heirloom landraces", roast: "light",
    notes: ["Jasmine", "White peach", "Bergamot"], profile: { acidity: 5, body: 2, sweetness: 4 }, price: 19, inks: ["pink", "blue"], tag: "Bestseller", brew: ["pour-over", "cold-brew"],
    blurb: "Tea-like and floral — the cup that converts people.",
    description: "Grown by smallholders around the Hambela washing station and dried slowly on raised beds. We roast it light and fast so the jasmine stays loud and the finish stays clean, like peach iced tea with a twist of bergamot.",
  }),
  coffee({
    slug: "nyeri-gichathaini", name: "Nyeri Gichathaini", cat: "single-origin", origin: "Kenya", region: "Nyeri County", process: "Washed", altitude: "1,700–1,800 m", varietal: "SL28, SL34, Ruiru 11", roast: "light",
    notes: ["Blackcurrant", "Pink grapefruit", "Cane sugar"], profile: { acidity: 5, body: 3, sweetness: 4 }, price: 21, inks: ["violet", "orange"], tag: "New lot", brew: ["pour-over", "french-press"],
    blurb: "Juicy, savoury-sweet and loud with blackcurrant.",
    description: "A cooperative lot from the slopes of Mount Kenya, double-fermented and washed. Expect a big blackcurrant hit, a grapefruit snap and a syrupy cane-sugar finish that lingers.",
  }),
  coffee({
    slug: "huye-natural", name: "Huye Natural", cat: "single-origin", origin: "Rwanda", region: "Huye, Southern Province", process: "Natural", altitude: "1,800–2,000 m", varietal: "Red Bourbon", roast: "light",
    notes: ["Strawberry", "Hibiscus", "Cola"], profile: { acidity: 4, body: 3, sweetness: 5 }, price: 20, inks: ["red", "teal"], brew: ["pour-over", "cold-brew"],
    blurb: "Strawberry jam on toast, with a fizzy cola edge.",
    description: "Whole cherries dried for 21 days on raised beds, turned by hand every hour. The result is jammy and wild without tipping into boozy — strawberry, hibiscus and a cola-like sparkle.",
  }),
  coffee({
    slug: "huila-el-paraiso", name: "Huila El Paraíso", cat: "single-origin", origin: "Colombia", region: "Huila", process: "Washed", altitude: "1,650–1,900 m", varietal: "Caturra, Castillo", roast: "medium",
    notes: ["Red apple", "Panela", "Cocoa"], profile: { acidity: 3, body: 3, sweetness: 4 }, price: 18, inks: ["yellow", "blue"], brew: ["pour-over", "moka-pot", "french-press"],
    blurb: "Crisp apple and brown sugar. An everyday hero.",
    description: "From a family farm we've bought from for five harvests. Balanced, sweet and forgiving — it tastes good in every brewer you own, which is why it's our most-reordered bag.",
  }),
  coffee({
    slug: "tarrazu-honey", name: "Tarrazú Honey", cat: "single-origin", origin: "Costa Rica", region: "Tarrazú", process: "Yellow honey", altitude: "1,600–1,900 m", varietal: "Catuaí", roast: "medium",
    notes: ["Apricot", "Wildflower honey", "Cacao nib"], profile: { acidity: 3, body: 3, sweetness: 5 }, price: 19, inks: ["orange", "green"], brew: ["pour-over", "espresso"],
    blurb: "Stone fruit and honey, round and glossy.",
    description: "Pulped, then dried with some of the sticky mucilage left on — the 'honey' process. That adds body and a candied apricot sweetness that makes it a lovely single-origin espresso, too.",
  }),
  coffee({
    slug: "huehuetenango", name: "Huehuetenango", cat: "single-origin", origin: "Guatemala", region: "Huehuetenango", process: "Washed", altitude: "1,500–1,800 m", varietal: "Bourbon, Caturra", roast: "medium",
    notes: ["Milk chocolate", "Almond", "Orange zest"], profile: { acidity: 3, body: 4, sweetness: 4 }, price: 17, inks: ["bean", "orange"], brew: ["french-press", "moka-pot"],
    blurb: "Chocolate-orange comfort in a mug.",
    description: "High, dry mountain air keeps these beans dense and sweet. Roasted a touch longer for a chocolatey body with a bright orange-zest finish — brilliant with milk.",
  }),
  coffee({
    slug: "cajamarca", name: "Cajamarca", cat: "single-origin", origin: "Peru", region: "Cajamarca", process: "Washed", altitude: "1,700–1,950 m", varietal: "Typica, Bourbon", roast: "medium",
    notes: ["Hazelnut", "Caramel", "Plum"], profile: { acidity: 2, body: 4, sweetness: 4 }, price: 16, inks: ["green", "pink"], brew: ["french-press", "moka-pot"],
    blurb: "Nutty, mellow and impossible to dislike.",
    description: "Organic-farmed by a women-led producer group. Soft acidity, hazelnut and caramel up front, a ripe-plum note as it cools. The one we drink on Sunday mornings.",
  }),
  coffee({
    slug: "gayo-mountain", name: "Gayo Mountain", cat: "single-origin", origin: "Sumatra", region: "Aceh, Indonesia", process: "Wet-hulled", altitude: "1,400–1,600 m", varietal: "Ateng, Tim Tim", roast: "dark",
    notes: ["Cedar", "Dark chocolate", "Clove"], profile: { acidity: 1, body: 5, sweetness: 3 }, price: 17, inks: ["teal", "bean"], brew: ["french-press", "cold-brew"],
    blurb: "Heavy, earthy and spiced. A winter coffee.",
    description: "Wet-hulling gives Sumatran coffee its signature syrupy body and forest-floor depth. We take it darker to bring out cedar, clove and bittersweet chocolate.",
  }),
  coffee({
    slug: "morning-bloom", name: "Morning Bloom", cat: "blends", origin: "Colombia + Ethiopia", process: "Washed", roast: "medium",
    notes: ["Toffee", "Mandarin", "Brown butter"], profile: { acidity: 3, body: 3, sweetness: 5 }, price: 15, inks: ["orange", "blue"], tag: "House blend", brew: ["pour-over", "french-press", "moka-pot"],
    blurb: "Our house blend. Sweet, bright, never boring.",
    description: "Two-thirds Colombian for caramel backbone, one-third washed Ethiopian for a lift of citrus. It's the coffee we pour on bar every day and the one most subscribers start with.",
  }),
  coffee({
    slug: "night-shift", name: "Night Shift", cat: "blends", origin: "Brazil + Sumatra", process: "Natural / wet-hulled", roast: "dark",
    notes: ["Molasses", "Cocoa", "Toasted marshmallow"], profile: { acidity: 1, body: 5, sweetness: 3 }, price: 15, inks: ["violet", "bean"], brew: ["french-press", "moka-pot", "cold-brew"],
    blurb: "Dark, smooth and low-acid. Built for milk.",
    description: "A dark blend that skips the burnt-toast bitterness. Brazilian naturals for chocolate, a splash of Sumatra for weight. Makes a seriously good cold brew.",
  }),
  coffee({
    slug: "garden-party", name: "Garden Party", cat: "blends", origin: "Rwanda + Kenya", process: "Natural / washed", roast: "light",
    notes: ["Raspberry", "Rose", "Lemonade"], profile: { acidity: 5, body: 2, sweetness: 4 }, price: 17, inks: ["pink", "green"], tag: "Seasonal", brew: ["pour-over", "cold-brew"],
    blurb: "A seasonal blend that tastes like summer.",
    description: "Only around while these two lots are fresh. Raspberry and rose from the Rwandan natural, a lemonade snap from the Kenyan. Spectacular over ice.",
  }),
  coffee({
    slug: "velvet-espresso", name: "Velvet Espresso", cat: "espresso", origin: "Brazil + Colombia + Ethiopia", process: "Mixed", roast: "medium",
    notes: ["Dark cherry", "Praline", "Cocoa"], profile: { acidity: 2, body: 5, sweetness: 5 }, price: 16, inks: ["red", "blue"], tag: "Bestseller", brew: ["espresso", "moka-pot"],
    blurb: "Thick, sweet shots that love milk.",
    description: "Built on bar, dialled across hundreds of flat whites. Praline sweetness, a cherry top note and a crema you can stand a spoon in. Forgiving on home machines.",
  }),
  coffee({
    slug: "signal-espresso", name: "Signal Espresso", cat: "espresso", origin: "Ethiopia + Costa Rica", process: "Washed / honey", roast: "light",
    notes: ["Blood orange", "Honey", "Black tea"], profile: { acidity: 4, body: 3, sweetness: 4 }, price: 17, inks: ["yellow", "violet"], brew: ["espresso", "pour-over"],
    blurb: "A bright modern espresso for straight shots.",
    description: "Lighter-roasted for people who drink espresso black. Juicy blood orange, honey and a black-tea finish. Pull it a little longer — 1:2.5 is the sweet spot.",
  }),
  coffee({
    slug: "sleepwalker-decaf", name: "Sleepwalker Decaf", cat: "decaf", origin: "Colombia", region: "Huila", process: "Sugarcane decaf", roast: "medium",
    notes: ["Fudge", "Red grape", "Graham cracker"], profile: { acidity: 2, body: 4, sweetness: 4 }, price: 16, inks: ["blue", "pink"], brew: ["pour-over", "french-press", "espresso"],
    blurb: "Decaf that doesn't taste like a compromise.",
    description: "Decaffeinated with ethyl acetate made from fermented sugarcane, a gentle process that keeps the sweetness. Fudgy and grape-y — you'll forget it's decaf.",
  }),
  {
    slug: "bloom-dripper", name: "Bloom Dripper", cat: "gear", kind: "dripper", sizes: one(28), option: { label: "Glaze", values: ["Cream", "Cobalt", "Orange"] },
    notes: ["Ceramic", "Single cup", "Fits size 02 filters"], blurb: "A heavy ceramic cone that holds heat.", inks: ["orange", "blue"], tag: "Gear", brew: ["pour-over"],
    description: "Slip-cast stoneware with spiral ribs for an even flow. Pre-heat it with hot water and it keeps your brew steady from first pour to last drip.",
  },
  {
    slug: "gooseneck-kettle", name: "Gooseneck Kettle", cat: "gear", kind: "kettle", sizes: one(64), option: { label: "Finish", values: ["Matte black", "Brushed steel"] },
    notes: ["0.9 L", "Stovetop & induction", "Built-in thermometer"], blurb: "Pour like a barista, slowly and exactly.", inks: ["blue", "orange"], brew: ["pour-over"],
    description: "A narrow spout gives you full control of flow rate, and the lid thermometer tells you when you've hit 94°C. Works on gas, electric and induction.",
  },
  {
    slug: "burr-hand-grinder", name: "Burr Hand Grinder", cat: "gear", kind: "grinder", sizes: one(89),
    notes: ["Steel conical burrs", "30 g capacity", "40 grind steps"], blurb: "Consistent grinds, zero cables.", inks: ["teal", "orange"], tag: "Gear",
    description: "Stainless conical burrs and a dual-bearing shaft for an even grind from espresso to French press. Fold the handle and it packs in a tote.",
  },
  {
    slug: "paper-filters", name: "Paper Filters ×100", cat: "gear", kind: "filters", sizes: one(8),
    notes: ["Unbleached", "Size 02", "Compostable"], blurb: "Oxygen-whitened, never chlorine.", inks: ["yellow", "bean"], brew: ["pour-over"],
    description: "Thin, fast-draining papers that don't taste of cardboard. Rinse once with hot water before brewing and they're completely neutral.",
  },
  {
    slug: "riso-mug", name: "Riso Mug", cat: "merch", kind: "mug", sizes: one(22), option: { label: "Colour", values: ["Orange", "Cobalt"] },
    notes: ["350 ml", "Stoneware", "Dishwasher safe"], blurb: "A chunky mug printed with our two-ink logo.", inks: ["orange", "blue"],
    description: "Made in a small pottery, screen-printed with the Brew & Bloom mark. Big enough for a proper flat white with room for a biscuit dunk.",
  },
  {
    slug: "canvas-tote", name: "Canvas Tote", cat: "merch", kind: "tote", sizes: one(18),
    notes: ["Heavy cotton", "Fits 4 bags", "Inside pocket"], blurb: "Carries 4 bags of beans and a croissant.", inks: ["blue", "pink"],
    description: "Thick organic cotton canvas, riso-inspired print on both sides. The inside pocket is exactly the size of a 250 g bag — we checked.",
  },
];

export const PRODUCTS: Product[] = LIST.map((p, i) => ({ ...p, no: 101 + i }));

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const fromPrice = (p: Product) => Math.min(...p.sizes.map((s) => s.price));
export const catLabel = (c: Cat) => CATS.find((x) => x.id === c)?.label ?? c;
export const isCoffee = (p: Product) => p.kind === "bag";
export const inkOf = (n: InkName) => INK[n];
export const related = (p: Product, n = 4) => {
  const same = PRODUCTS.filter((x) => x.slug !== p.slug && x.cat === p.cat);
  const rest = PRODUCTS.filter((x) => x.slug !== p.slug && x.cat !== p.cat && isCoffee(x) === isCoffee(p));
  return [...same, ...rest].slice(0, n);
};
export const ROAST_LEVEL: Record<Roast, number> = { light: 1, medium: 2, dark: 3 };
