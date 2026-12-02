import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER, imageKitUrl, whatsappHref } from "./config";

export const site = {
  name: "Pixel Bees",
  fullName: "Pixel Bees Photography",
  tagline: "Emotion, framed in light.",
  location: "Salem, Tamil Nadu, India",
  city: "Salem",
  region: "Tamil Nadu",
  country: "India",
  whatsapp: WHATSAPP_NUMBER,
  whatsappDisplay: WHATSAPP_DISPLAY,
  instagram: "https://www.instagram.com/pixelbeesphotography/",
  instagramHandle: "@pixelbeesphotography",
  hours: "Mon — Sun · 9:00 AM – 9:00 PM IST",
  established: "2016",
} as const;

/** Returns null while the WhatsApp number is unconfigured. */
export const waLink = (message: string) => whatsappHref(message);

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "experience", label: "Experiences" },
  { id: "packages", label: "Packages" },
  { id: "contact", label: "Contact" },
] as const;

export type CategoryId = "fashion" | "wedding" | "fineart" | "creative";

export const categories: { id: CategoryId | "all"; label: string; short: string }[] = [
  { id: "all", label: "All Work", short: "All" },
  { id: "fashion", label: "Fashion & Editorial", short: "Fashion" },
  { id: "wedding", label: "Wedding Documentary", short: "Wedding" },
  { id: "fineart", label: "Fine Art Portraiture", short: "Fine Art" },
  { id: "creative", label: "Creative Studio Shoots", short: "Studio" },
];

export type Work = {
  id: string;
  title: string;
  location: string;
  year: string;
  category: CategoryId;
  image: string;
  alt: string;
  span: 4 | 5 | 6 | 7 | 8 | 12;
  ratio: string;
  width: number;
  height: number;
};

export const works: Work[] = [
  {
    id: "w01",
    title: "Concrete Avant-Garde",
    location: "Studio Space",
    year: "2026",
    category: "fashion",
    image: imageKitUrl("fashion-01.webp"),
    alt: "Editorial fashion portrait against a concrete studio backdrop",
    span: 5,
    ratio: "4 / 5",
    width: 1280,
    height: 1600,
  },
  {
    id: "w02",
    title: "Mugurtham Traditions",
    location: "Heritage Hall",
    year: "2026",
    category: "wedding",
    image: imageKitUrl("wedding-01.webp"),
    alt: "Bride in traditional South Indian wedding attire during the muhurtham",
    span: 7,
    ratio: "1 / 1",
    width: 1079,
    height: 1079,
  },
  {
    id: "w03",
    title: "Solitude & Sound",
    location: "Minimalist Set",
    year: "2025",
    category: "fineart",
    image: imageKitUrl("fineart-01.webp"),
    alt: "Fine art portrait with dramatic directional studio light",
    span: 7,
    ratio: "3 / 2",
    width: 1440,
    height: 960,
  },
  {
    id: "w04",
    title: "Aperture & Appetite",
    location: "Culinary Studio",
    year: "2025",
    category: "creative",
    image: imageKitUrl("creative-04.webp"),
    alt: "Dark and moody culinary photography, styled for an editorial feature",
    span: 5,
    ratio: "1 / 1",
    width: 1440,
    height: 1440,
  },
  {
    id: "w05",
    title: "Shoreline Vows",
    location: "Coastal Pavilion",
    year: "2026",
    category: "wedding",
    image: imageKitUrl("wedding-02.webp"),
    alt: "Candid wedding documentary photograph of a couple on the shoreline",
    span: 7,
    ratio: "16 / 9",
    width: 1440,
    height: 810,
  },
  {
    id: "w06",
    title: "HD Beauty Campaign",
    location: "Studio Loft",
    year: "2026",
    category: "fashion",
    image: imageKitUrl("fashion-02.webp"),
    alt: "Close-up beauty campaign portrait with sculpted lighting",
    span: 5,
    ratio: "4 / 5",
    width: 1080,
    height: 1350,
  },
  {
    id: "w07",
    title: "The Secret Garden",
    location: "Natural Reserve",
    year: "2025",
    category: "fineart",
    image: imageKitUrl("fineart-02.webp"),
    alt: "Fine art outdoor portrait framed by soft natural foliage",
    span: 4,
    ratio: "4 / 5",
    width: 1080,
    height: 1350,
  },
  {
    id: "w08",
    title: "Do Own Style Performance",
    location: "Live Auditorium",
    year: "2026",
    category: "creative",
    image: imageKitUrl("creative-02.webp"),
    alt: "Stage performance captured in motion with theatrical lighting",
    span: 8,
    ratio: "16 / 9",
    width: 1440,
    height: 810,
  },
  {
    id: "w09",
    title: "Radiant Bridal Essence",
    location: "Heritage Fort",
    year: "2026",
    category: "wedding",
    image: imageKitUrl("wedding-03.webp"),
    alt: "Bridal portrait in heirloom jewellery and warm heritage light",
    span: 4,
    ratio: "1 / 1",
    width: 1440,
    height: 1440,
  },
  {
    id: "w10",
    title: "The Yuletide Editorial",
    location: "Cosy Log Cabin",
    year: "2025",
    category: "fashion",
    image: imageKitUrl("fashion-03.webp"),
    alt: "Fashion editorial hair and beauty styling photographed indoors",
    span: 4,
    ratio: "4 / 5",
    width: 1080,
    height: 1350,
  },
  {
    id: "w11",
    title: "Candid Childhood Narratives",
    location: "Natural Play Fields",
    year: "2025",
    category: "fineart",
    image: imageKitUrl("fineart-03.webp"),
    alt: "Candid fine art portrait of a child in natural light",
    span: 4,
    ratio: "4 / 5",
    width: 1280,
    height: 1600,
  },
  {
    id: "w12",
    title: "Divine Devotion",
    location: "Mythological Set",
    year: "2025",
    category: "creative",
    image: imageKitUrl("creative-03.webp"),
    alt: "Costumed mythological studio portrait with rich colour and shadow",
    span: 4,
    ratio: "4 / 5",
    width: 1279,
    height: 1600,
  },
  {
    id: "w13",
    title: "Bridal Look Shoot",
    location: "Royal Palace Set",
    year: "2026",
    category: "wedding",
    image: imageKitUrl("wedding-04.webp"),
    alt: "Editorial bridal portrait in a palace-inspired setting",
    span: 4,
    ratio: "4 / 5",
    width: 1080,
    height: 1350,
  },
  {
    id: "w14",
    title: "A Quiet Afternoon",
    location: "Family Home",
    year: "2025",
    category: "fineart",
    image: imageKitUrl("fineart-04.webp"),
    alt: "Warm documentary family portrait at home",
    span: 4,
    ratio: "4 / 5",
    width: 1080,
    height: 1350,
  },
  {
    id: "w15",
    title: "Strings & Shadow",
    location: "Recording Studio",
    year: "2025",
    category: "creative",
    image: imageKitUrl("creative-01.webp"),
    alt: "Musician with a guitar in a low-key studio portrait",
    span: 12,
    ratio: "3 / 2",
    width: 1440,
    height: 960,
  },
];

export type PackageId = "standard" | "premium" | "elite";

export type Package = {
  id: PackageId;
  index: string;
  name: string;
  tier: string;
  focus: string;
  summary: string;
  features: string[];
  tag?: string;
};

export const packages: Package[] = [
  {
    id: "standard",
    index: "01",
    name: "Standard",
    tier: "Essential Experience",
    focus: "Fashion & Editorial",
    summary: "For lookbooks, model tests and debut campaigns that need a clear, confident visual voice.",
    features: [
      "Principal fashion photographer & creative direction",
      "Creative concept mapping",
      "Basic style briefing",
      "Studio flash & high-contrast lighting setup",
      "15 high-resolution retouched photographs",
    ],
  },
  {
    id: "premium",
    index: "02",
    name: "Premium",
    tier: "Signature Experience",
    focus: "Wedding Documentary",
    summary: "For weddings told honestly — the rituals, the glances, and everything between.",
    features: [
      "Dual photographer team",
      "Candid and traditional photography",
      "Dedicated candid video",
      "Cinematic highlight teaser",
      "Custom premium linen album",
      "150+ expertly colour-graded photographs",
    ],
    tag: "Most chosen",
  },
  {
    id: "elite",
    index: "03",
    name: "Elite",
    tier: "Luxury Production",
    focus: "Fine Art Portraiture & Grand Events",
    summary: "For destination celebrations and large-scale productions that deserve a full creative crew.",
    features: [
      "Full multi-crew photography team",
      "Traditional and candid photography",
      "Cinema direction",
      "Outdoor or destination pre-wedding shoot",
      "Luxury signature album",
      "Live venue display experience",
    ],
  },
];

export type FormatId = "Fashion & Editorial" | "Wedding Documentary" | "Fine Art Portraiture" | "Other Studio Shoot";

export const formats: { id: FormatId; blurb: string }[] = [
  { id: "Fashion & Editorial", blurb: "Campaigns, lookbooks & narrative-led fashion." },
  { id: "Wedding Documentary", blurb: "Unscripted rituals, held with a cinematic eye." },
  { id: "Fine Art Portraiture", blurb: "Quiet, considered portraits with lasting presence." },
  { id: "Other Studio Shoot", blurb: "Product, food, music & conceptual commissions." },
];

export const sessionTypes = ["Half-Day Session", "Full-Day Session"] as const;
export type SessionType = (typeof sessionTypes)[number];

export type Testimonial = {
  id: string;
  name: string;
  category: string;
  quote: string;
  image: string;
  alt: string;
  project: string;
  width: number;
  height: number;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Elena & Marcus",
    category: "Wedding Documentary",
    quote:
      "The photographs felt effortless, intimate, and completely true to us. Every moment was captured with such care that looking through the gallery felt like reliving the day.",
    image: imageKitUrl("wedding-02.webp"),
    alt: "Elena and Marcus on their wedding day",
    project: "Shoreline Vows · 2026",
    width: 1440,
    height: 810,
  },
  {
    id: "t2",
    name: "Creative Director",
    category: "Fashion & Editorial",
    quote:
      "They understand that a campaign is not a collection of images but a single atmosphere. The frames arrived with a point of view — precise, restrained, unmistakably ours.",
    image: imageKitUrl("about-detail.webp"),
    alt: "Creative director portrait from a beauty campaign",
    project: "HD Beauty Campaign · 2026",
    width: 999,
    height: 1248,
  },
  {
    id: "t3",
    name: "Dr. Adrian Vance",
    category: "Fine Art Portraiture",
    quote:
      "I expected a portrait. I received a document of a moment in my life I did not know how to describe until I saw it.",
    image: imageKitUrl("about-main.webp"),
    alt: "Fine art portrait of Dr. Adrian Vance",
    project: "Solitude & Sound · 2025",
    width: 1200,
    height: 1500,
  },
  {
    id: "t4",
    name: "Sasha & Julian",
    category: "Wedding Documentary",
    quote:
      "Nothing felt staged. They moved through the day like old friends, and somehow caught every glance we thought no one had seen.",
    image: imageKitUrl("experience.webp"),
    alt: "Sasha and Julian photographed during their wedding documentary",
    project: "Mugurtham Traditions · 2026",
    width: 1440,
    height: 810,
  },
  {
    id: "t5",
    name: "The Iyer Family",
    category: "Fine Art Portraiture",
    quote:
      "Three generations, one afternoon, and a set of photographs our family will argue over, cry over, and keep forever.",
    image: imageKitUrl("fineart-04.webp"),
    alt: "The Iyer family photographed at home",
    project: "A Quiet Afternoon · 2025",
    width: 1080,
    height: 1350,
  },
  {
    id: "t6",
    name: "Chef Vivek",
    category: "Creative Studio Shoot",
    quote:
      "Canvas, heat, and shadow — they translated the texture of the kitchen into something that belongs on a gallery wall.",
    image: imageKitUrl("chef-vivek.webp"),
    alt: "Chef Vivek in his culinary studio",
    project: "Aperture & Appetite · 2025",
    width: 1440,
    height: 1440,
  },
];

export const process = [
  { index: "01", title: "Conversation", copy: "We begin with the story — mood, references, the feeling you want to keep." },
  { index: "02", title: "Direction", copy: "Concept, styling and light are composed into a considered visual plan." },
  { index: "03", title: "Creation", copy: "An unhurried session, directed with precision and room for the unplanned." },
  { index: "04", title: "Archive", copy: "Every frame hand-graded and delivered as a lasting, tangible record." },
];
