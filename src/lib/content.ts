import { PHOTOS } from "./site";

/* ---------- Flavour wheel: each slice recommends one coffee ---------- */
export const FLAVOURS = [
  { id: "floral", label: "Floral", ink: "pink", slug: "guji-hambela", line: "Jasmine, bergamot, tea-like and delicate." },
  { id: "berry", label: "Berry", ink: "red", slug: "huye-natural", line: "Jammy strawberry and hibiscus with a fizzy finish." },
  { id: "citrus", label: "Citrus", ink: "yellow", slug: "nyeri-gichathaini", line: "Grapefruit and blackcurrant — bright and juicy." },
  { id: "stone", label: "Stone fruit", ink: "orange", slug: "tarrazu-honey", line: "Apricot and honey, round and glossy." },
  { id: "caramel", label: "Caramel", ink: "green", slug: "morning-bloom", line: "Toffee and mandarin, our sweet house blend." },
  { id: "chocolate", label: "Chocolate", ink: "bean", slug: "huehuetenango", line: "Milk chocolate with an orange-zest snap." },
  { id: "nutty", label: "Nutty", ink: "teal", slug: "cajamarca", line: "Hazelnut and caramel, soft and mellow." },
  { id: "smoky", label: "Spice & smoke", ink: "violet", slug: "gayo-mountain", line: "Cedar, clove and bittersweet cocoa." },
] as const;

/* ---------- Origins list (home) ---------- */
export const ORIGINS = [
  { country: "Ethiopia", region: "Guji", process: "Washed", alt: "2,100 m", slug: "guji-hambela", years: 4 },
  { country: "Kenya", region: "Nyeri", process: "Washed", alt: "1,750 m", slug: "nyeri-gichathaini", years: 2 },
  { country: "Rwanda", region: "Huye", process: "Natural", alt: "1,900 m", slug: "huye-natural", years: 3 },
  { country: "Colombia", region: "Huila", process: "Washed", alt: "1,800 m", slug: "huila-el-paraiso", years: 5 },
  { country: "Costa Rica", region: "Tarrazú", process: "Honey", alt: "1,750 m", slug: "tarrazu-honey", years: 3 },
  { country: "Guatemala", region: "Huehuetenango", process: "Washed", alt: "1,650 m", slug: "huehuetenango", years: 4 },
  { country: "Peru", region: "Cajamarca", process: "Washed", alt: "1,850 m", slug: "cajamarca", years: 2 },
  { country: "Sumatra", region: "Aceh", process: "Wet-hulled", alt: "1,500 m", slug: "gayo-mountain", years: 3 },
];

/* ---------- Roast curve stages (pose to pose) ---------- */
export const STAGES = [
  { n: "01", title: "Green", temp: 22, time: "0:00", colour: "#9db67a", text: "Raw seeds arrive in jute sacks — grassy, hard as pebbles and full of water. We cup every lot before it earns a slot on the roaster." },
  { n: "02", title: "Drying", temp: 160, time: "4:30", colour: "#e2b85c", text: "Moisture steams off and the beans turn straw-yellow. Smells like fresh bread. Too fast here and the cup tastes grassy." },
  { n: "03", title: "First crack", temp: 196, time: "8:10", colour: "#a8642f", text: "Pressure builds until the beans pop like popcorn. Sugars caramelise — this is where sweetness is born." },
  { n: "04", title: "Development", temp: 208, time: "9:40", colour: "#5a3018", text: "We stop the roast within seconds of our target, then cool the beans in a whirling tray. Rested 3 days, then shipped." },
];

/* ---------- Brew guides ---------- */
export interface Guide {
  slug: string;
  name: string;
  short: string;
  ratio: string;
  dose: string;
  water: string;
  grind: string;
  temp: string;
  time: string;
  level: "Easy" | "Medium" | "Fiddly";
  intro: string;
  gear: string[];
  steps: { at: number; title: string; text: string; pour?: number }[];
  tips: string[];
  coffee: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: "pour-over", name: "Pour-over", short: "Clean, bright and clear. Shows off light roasts.", ratio: "1:16", dose: "15 g", water: "250 g", grind: "Medium-fine, like sea salt", temp: "94°C", time: "3:00", level: "Medium",
    intro: "A cone dripper rewards a little patience with the clearest, most aromatic cup you can make at home. Pour slowly, in stages, and let the bed drain flat.",
    gear: ["Cone dripper", "Paper filter", "Gooseneck kettle", "Scale", "Mug or carafe"],
    steps: [
      { at: 0, title: "Bloom", text: "Pour 40 g of water to wet every ground. Watch it puff up as CO₂ escapes.", pour: 40 },
      { at: 40, title: "First pour", text: "Pour in slow spirals from the centre out, up to 150 g.", pour: 150 },
      { at: 75, title: "Second pour", text: "Keep the same gentle spiral up to 250 g. Avoid pouring on the paper.", pour: 250 },
      { at: 110, title: "Swirl", text: "Give the dripper one gentle swirl so the bed settles flat.", pour: 250 },
      { at: 180, title: "Drawdown", text: "It should finish draining around 3:00. Faster? Grind finer. Slower? Coarser.", pour: 250 },
    ],
    tips: ["Rinse the paper with hot water first — it removes papery taste and pre-heats the cone.", "If the bed ends up domed or cratered, pour more gently from a lower height."],
    coffee: ["guji-hambela", "nyeri-gichathaini", "morning-bloom"],
  },
  {
    slug: "french-press", name: "French press", short: "Rich, heavy body. The easiest great coffee.", ratio: "1:15", dose: "30 g", water: "450 g", grind: "Coarse, like breadcrumbs", temp: "95°C", time: "8:00", level: "Easy",
    intro: "Immersion brewing is forgiving: everything steeps together. Our trick is a long, lazy steep and a 'skim' instead of a hard plunge, which gives a cleaner, sweeter cup.",
    gear: ["French press", "Kettle", "Scale", "Spoon"],
    steps: [
      { at: 0, title: "Pour", text: "Add all 450 g of water in one go, making sure every ground gets wet.", pour: 450 },
      { at: 240, title: "Break the crust", text: "Stir the floating crust gently with a spoon so it sinks.", pour: 450 },
      { at: 270, title: "Skim", text: "Scoop off any foam and floating bits left on top.", pour: 450 },
      { at: 300, title: "Wait", text: "Leave it alone for 3 more minutes so the fines settle to the bottom.", pour: 450 },
      { at: 480, title: "Plunge & pour", text: "Press only to the surface of the coffee — don't squash the grounds — then pour.", pour: 450 },
    ],
    tips: ["Pour everything out once it's brewed; coffee left on the grounds turns bitter.", "Coarser grind = less sludge in the last sip."],
    coffee: ["huehuetenango", "cajamarca", "night-shift"],
  },
  {
    slug: "moka-pot", name: "Moka pot", short: "Strong and syrupy. Stovetop espresso-ish.", ratio: "1:7", dose: "17 g", water: "120 g", grind: "Fine, but not powder", temp: "Hot off the boil", time: "4:00", level: "Easy",
    intro: "The moka pot pushes boiling water up through coffee with steam pressure. Start with hot water and pull it off early — that's the difference between sweet and scorched.",
    gear: ["Moka pot", "Kettle", "Scale", "Damp cloth"],
    steps: [
      { at: 0, title: "Fill", text: "Pour just-boiled water into the base up to the valve.", pour: 120 },
      { at: 30, title: "Load", text: "Fill the basket level with coffee, no tamping, and screw it together with a towel.", pour: 120 },
      { at: 60, title: "Medium heat", text: "Put it on a medium flame with the lid open.", pour: 120 },
      { at: 180, title: "Watch the flow", text: "When coffee runs honey-coloured and starts to gurgle, take it off the heat.", pour: 120 },
      { at: 210, title: "Cool the base", text: "Wrap the base in a damp cloth to stop extraction, then serve.", pour: 120 },
    ],
    tips: ["Never tamp the grounds — the pot isn't built for that pressure.", "Clean with only hot water; the oils season the pot."],
    coffee: ["huila-el-paraiso", "velvet-espresso", "night-shift"],
  },
  {
    slug: "cold-brew", name: "Cold brew", short: "Smooth, low-acid and made while you sleep.", ratio: "1:8", dose: "100 g", water: "800 g", grind: "Extra coarse", temp: "Cold tap water", time: "14 hours", level: "Easy",
    intro: "Steeping in cold water for half a day pulls out chocolate and fruit with very little bitterness. Make a concentrate and dilute it 1:1 over ice.",
    gear: ["Large jar", "Sieve", "Paper filter", "Scale"],
    steps: [
      { at: 0, title: "Combine", text: "Stir 100 g of coarse coffee into 800 g of cold water until it's all wet.", pour: 800 },
      { at: 60, title: "Cover", text: "Lid on, into the fridge. Go to bed.", pour: 800 },
      { at: 120, title: "Steep", text: "Leave it for 12–16 hours. 14 is our sweet spot.", pour: 800 },
      { at: 180, title: "Strain", text: "Pour through a sieve, then again through a paper filter.", pour: 800 },
      { at: 240, title: "Serve", text: "Dilute 1:1 with water or milk over lots of ice. Keeps a week in the fridge.", pour: 800 },
    ],
    tips: ["Fruity naturals make outrageous cold brew — try Huye Natural.", "Too strong? Dilute more. Too weak next time? Steep longer, not finer."],
    coffee: ["huye-natural", "garden-party", "gayo-mountain"],
  },
  {
    slug: "espresso", name: "Espresso", short: "Concentrated and intense. The base of every latte.", ratio: "1:2", dose: "18 g", water: "36 g out", grind: "Fine, like powdered sugar", temp: "93°C", time: "0:30", level: "Fiddly",
    intro: "Espresso is a recipe: dose in, yield out, time. Change one thing at a time. Most of the magic is in the grind.",
    gear: ["Espresso machine", "Grinder", "Tamper", "Scale"],
    steps: [
      { at: 0, title: "Dose", text: "Grind 18 g into a dry basket and level it with a gentle tap.", pour: 0 },
      { at: 5, title: "Tamp", text: "Tamp level and firm — consistency matters more than force.", pour: 0 },
      { at: 10, title: "Pull", text: "Start the shot. First drips should appear around 6–8 seconds.", pour: 10 },
      { at: 20, title: "Watch", text: "The stream should look like warm honey, tiger-striped.", pour: 26 },
      { at: 30, title: "Stop", text: "Stop at 36 g. Sour? Grind finer. Bitter? Grind coarser.", pour: 36 },
    ],
    tips: ["Weigh your output, not the volume — crema lies.", "Flush the group head before every shot."],
    coffee: ["velvet-espresso", "signal-espresso", "tarrazu-honey"],
  },
];

/* ---------- Cafés ---------- */
export const CAFES = [
  {
    slug: "foundry-lane", name: "Foundry Lane", kind: "Roastery café", address: "14 Foundry Lane", photo: PHOTOS.counter,
    hours: { weekdays: [7, 18], weekend: [8, 17] } as Record<"weekdays" | "weekend", [number, number]>, pos: { x: 26, y: 38 },
    features: ["Roaster on show", "Public cupping Saturdays 10:00", "Bean refills"], ink: "orange",
    blurb: "Where it all happens. Watch the roaster through the glass while you drink.",
  },
  {
    slug: "canal-street", name: "Canal Street", kind: "Espresso bar", address: "3 Canal Street", photo: PHOTOS.cafe,
    hours: { weekdays: [6, 16], weekend: [8, 15] } as Record<"weekdays" | "weekend", [number, number]>, pos: { x: 62, y: 62 },
    features: ["Stand-up bar", "Pastries from Crumb & Co.", "Dog friendly"], ink: "blue",
    blurb: "A tiny, busy bar for commuters. Shots in under two minutes, promised.",
  },
  {
    slug: "garden-market", name: "Garden Market", kind: "Kiosk", address: "Stall 22, Garden Market", photo: PHOTOS.iced,
    hours: { weekdays: [8, 14], weekend: [8, 16] } as Record<"weekdays" | "weekend", [number, number]>, pos: { x: 78, y: 24 },
    features: ["Cold brew on tap", "Seasonal tonics", "Outdoor seating"], ink: "pink",
    blurb: "Our sunny kiosk in the flower market. Iced everything, all year round.",
  },
];

/* ---------- Reviews ---------- */
export const REVIEWS = [
  { name: "Priya S.", where: "Subscriber since 2024", text: "The Guji ruined supermarket coffee for me forever. Tastes like peach iced tea, and the bag shows up the day after roasting.", product: "Guji Hambela" },
  { name: "Tomás R.", where: "Verified buyer", text: "Ordered the moka-pot grind of Huila and followed the brew guide exactly. Best stovetop coffee I've made in ten years.", product: "Huila El Paraíso" },
  { name: "Hannah K.", where: "Subscriber since 2025", text: "Pausing and swapping coffees takes two taps. I've tried six origins now and the roast notes card is my favourite bit of post.", product: "Subscription" },
  { name: "Daniel O.", where: "Verified buyer", text: "Velvet Espresso dialled in on my home machine in three shots. Thick, sweet, lovely in a flat white.", product: "Velvet Espresso" },
];

/* ---------- About ---------- */
export const TIMELINE = [
  { year: "2017", text: "Two friends, one second-hand 1 kg roaster, a garage that smelled like toast for a year." },
  { year: "2019", text: "First market stall. Sold out of Ethiopian by 10 a.m. every Saturday." },
  { year: "2021", text: "Foundry Lane opens: a 15 kg roaster behind glass and a café in front of it." },
  { year: "2023", text: "Direct-trade relationships with seven farms; subscriptions launch." },
  { year: "2025", text: "Canal Street and the Garden Market kiosk join the family." },
  { year: "2026", text: "Roast No. 214 and counting — still every Tuesday." },
];

export const VALUES = [
  { title: "Roasted Tuesday, shipped by Thursday", text: "We roast to order once a week, so your bag is never more than 48 hours off the roaster when it leaves us.", ink: "orange" },
  { title: "We pay well above market price", text: "Every coffee is bought direct or through a transparent importer, and we publish what we paid per kilo.", ink: "blue" },
  { title: "Compostable bags, refills in café", text: "Our bags are home-compostable, and you can bring any container to Foundry Lane for a bean refill.", ink: "green" },
  { title: "Brew help from real humans", text: "Email us a photo of your setup and we'll reply with a recipe. Seriously — we love it.", ink: "pink" },
];

/* ---------- FAQ ---------- */
export const FAQS = [
  {
    id: "orders", group: "Orders & shipping",
    items: [
      { q: "When do you roast and ship?", a: "We roast every Tuesday and ship Wednesday and Thursday. Orders placed by Monday midnight go out in that week's roast." },
      { q: "How much is shipping?", a: "Standard shipping is $5 and free on orders over $40. Express (next-day) is $12." },
      { q: "Can I order whole bean and ground in one order?", a: "Yes — choose the grind for each bag on its product page. Each grind is a separate line in your bag." },
    ],
  },
  {
    id: "subscriptions", group: "Subscriptions",
    items: [
      { q: "How do subscriptions work?", a: "Pick a roast style, bag size and how often you want coffee. We choose a fresh coffee in that style each delivery, or you can lock in one favourite." },
      { q: "Can I pause, skip or cancel?", a: "Any time, from your account, with no fees. Changes made before Monday apply to that week's roast." },
      { q: "Do subscribers get a discount?", a: "Yes, 15% off every bag, free shipping on every delivery and first dibs on limited lots." },
    ],
  },
  {
    id: "coffee", group: "Coffee & brewing",
    items: [
      { q: "How fresh should coffee be?", a: "Most coffee tastes best 4–30 days after roasting. Espresso likes a little longer — 7 to 10 days of rest." },
      { q: "How should I store my beans?", a: "In the bag, sealed, somewhere cool and dark. Not the fridge — it adds moisture and fridge smells." },
      { q: "Which grind should I choose?", a: "Whole bean if you have a grinder (best flavour). Otherwise choose the grind that matches your brewer and we'll grind it fresh on roast day." },
    ],
  },
  {
    id: "returns", group: "Returns",
    items: [
      { q: "What if I don't like my coffee?", a: "Tell us within 30 days and we'll send a different coffee, free. We'd rather you find one you love." },
      { q: "Can I return brew gear?", a: "Unused gear can be returned within 30 days for a full refund. Damaged in transit? Send a photo and we'll replace it." },
    ],
  },
];
