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
    image: "/media/instagram/work-beauty-close.webp",
    alt: "Close-up bridal beauty portrait with gold jewellery and deep red tones",
    span: 5,
    ratio: "4 / 5",
    width: 1400,
    height: 1400,
  },
  {
    id: "w02",
    title: "Mugurtham Traditions",
    location: "Heritage Hall",
    year: "2026",
    category: "wedding",
    image: "/media/instagram/bridal-traditions.webp",
    alt: "Bride in traditional South Indian wedding attire with henna and gold jewellery",
    span: 7,
    ratio: "1 / 1",
    width: 1080,
    height: 1350,
  },
  {
    id: "w03",
    title: "Solitude & Sound",
    location: "Minimalist Set",
    year: "2025",
    category: "fineart",
    image: "/media/instagram/work-strings-art.webp",
    alt: "Double-exposure portrait of a violinist dissolving into particles",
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
    image: "/media/instagram/creative-culinary.webp",
    alt: "Wood-fired pizza topped with egg and herbs, photographed for an editorial food feature",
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
    image: "/media/instagram/work-couple-outdoor.webp",
    alt: "Candid wedding portrait of a couple outdoors",
    span: 7,
    ratio: "16 / 9",
    width: 1440,
    height: 960,
  },
  {
    id: "w06",
    title: "HD Beauty Campaign",
    location: "Studio Loft",
    year: "2026",
    category: "fashion",
    image: "/media/instagram/bridal-beauty.webp",
    alt: "Close-up bridal beauty portrait with silver jewellery and soft studio light",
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
    image: "/media/instagram/work-garden-woman.webp",
    alt: "Fine art portrait of a woman in green among garden foliage",
    span: 4,
    ratio: "4 / 5",
    width: 1120,
    height: 1400,
  },
  {
    id: "w08",
    title: "Do Own Style Performance",
    location: "Live Auditorium",
    year: "2026",
    category: "creative",
    image: "/media/instagram/work-convocation.webp",
    alt: "Graduates and guests gathered at a convocation celebration",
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
    image: "/media/instagram/bridal-golden.webp",
    alt: "Bridal portrait in a gold saree beside a shuttered window",
    span: 4,
    ratio: "1 / 1",
    width: 1120,
    height: 1400,
  },
  {
    id: "w10",
    title: "The Yuletide Editorial",
    location: "Cosy Log Cabin",
    year: "2025",
    category: "fashion",
    image: "/media/instagram/work-golden-bride.webp",
    alt: "Bridal portrait in a yellow silk saree with gold jewellery",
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
    image: "/media/instagram/work-child-girl.webp",
    alt: "Candid portrait of a young girl in an orange dress",
    span: 4,
    ratio: "4 / 5",
    width: 1080,
    height: 1350,
  },
  {
    id: "w12",
    title: "Divine Devotion",
    location: "Mythological Set",
    year: "2025",
    category: "creative",
    image: "/media/instagram/work-studio-gold.webp",
    alt: "Studio bridal portrait in traditional gold jewellery on a warm backdrop",
    span: 4,
    ratio: "4 / 5",
    width: 1080,
    height: 1350,
  },
  {
    id: "w13",
    title: "Bridal Look Shoot",
    location: "Royal Palace Set",
    year: "2026",
    category: "wedding",
    image: "/media/instagram/bridal-magenta.webp",
    alt: "Bridal portrait in a green blouse and gold jewellery against a magenta studio backdrop",
    span: 4,
    ratio: "4 / 5",
    width: 1024,
    height: 1280,
  },
  {
    id: "w14",
    title: "A Quiet Afternoon",
    location: "Family Home",
    year: "2025",
    category: "fineart",
    image: "/media/instagram/work-child-green.webp",
    alt: "Fine art portrait of a young girl in green",
    span: 4,
    ratio: "4 / 5",
    width: 1120,
    height: 1400,
  },
  {
    id: "w15",
    title: "Strings & Shadow",
    location: "Recording Studio",
    year: "2025",
    category: "creative",
    image: "/media/instagram/creative-strings.webp",
    alt: "Violinist performing in a low-key studio portrait",
    span: 12,
    ratio: "3 / 2",
    width: 1440,
    height: 960,
  },
];

/**
 * Hero carousel — the studio's strongest frames, cross-faded on a timer.
 * Kept here so the hero stays a thin presentation layer.
 */
export type HeroSlide = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const heroSlides: HeroSlide[] = [
  {
    src: "/media/instagram/wedding-silhouette.webp",
    alt: "A couple silhouetted beneath a flower-covered wedding arch",
    width: 1440,
    height: 809,
  },
  {
    src: "/media/instagram/feed-radiant.webp",
    alt: "Bride smiling in a blue and gold saree with jasmine garlands",
    width: 1440,
    height: 810,
  },
  {
    src: "/media/instagram/feed-couple.webp",
    alt: "Couple in wedding attire photographed against a dark studio backdrop",
    width: 1440,
    height: 810,
  },
  {
    src: "/media/instagram/bridal-diya.webp",
    alt: "Bride photographed at night among festival lights",
    width: 1440,
    height: 810,
  },
  {
    src: "/media/instagram/bridal-ringlight.webp",
    alt: "Bride lit by a ring light while getting ready",
    width: 1440,
    height: 810,
  },
];

/** Tiles for the "From the feed" strip on the collections page. */
export type InstagramItem = {
  id: string;
  kind: "photo" | "video";
  title: string;
  image: string;
  alt: string;
  href: string;
  /** Inline MP4 for reels hosted alongside the site. */
  video?: string;
  width: number;
  height: number;
};

export const instagramItems: InstagramItem[] = [
  {
    id: "ig1",
    kind: "photo",
    title: "The Reflection",
    image: "/media/instagram/feed-reflection.webp",
    alt: "Bride reflected in a mirror, wearing a deep red silk saree",
    href: "https://www.instagram.com/pixelbeesphotography/p/CqaE6BBPf9f/",
    width: 1080,
    height: 1350,
  },
  {
    id: "ig2",
    kind: "video",
    title: "Simply enchanting bride vibe",
    image: "/media/instagram/reel-bride.jpg",
    alt: "Close-up film portrait of a bride in gold jewellery",
    href: "https://www.instagram.com/pixelbeesphotography/reel/C0qVlZfrFnQ/",
    video: "/media/instagram/reel-bride.mp4",
    width: 720,
    height: 1280,
  },
  {
    id: "ig3",
    kind: "photo",
    title: "Heirloom Detail",
    image: "/media/instagram/feed-detail.webp",
    alt: "Close-up of a bride's hennaed hand resting on an antique gold necklace",
    href: "https://www.instagram.com/pixelbeesphotography/p/CgoSborP9O4/",
    width: 1120,
    height: 1400,
  },
  {
    id: "ig4",
    kind: "photo",
    title: "Quiet Devotion",
    image: "/media/instagram/feed-couple.webp",
    alt: "Couple in wedding attire photographed against a dark studio backdrop",
    href: "https://www.instagram.com/pixelbeesphotography/p/Cg6F34AP-SO/",
    width: 1440,
    height: 810,
  },
  {
    id: "ig5",
    kind: "video",
    title: "Of the Click",
    image: "/media/instagram/reel-teaser.jpg",
    alt: "Film still of a man leaning against a tree in a forest",
    href: "https://www.instagram.com/pixelbeesphotography/reel/Czn9gm0BgE3/",
    video: "/media/instagram/reel-teaser.mp4",
    width: 720,
    height: 1280,
  },
  {
    id: "ig6",
    kind: "photo",
    title: "Radiant",
    image: "/media/instagram/feed-radiant.webp",
    alt: "Bride smiling in a gold and red saree",
    href: "https://www.instagram.com/pixelbeesphotography/p/CqDaAhwPAAX/",
    width: 1440,
    height: 810,
  },
  {
    id: "ig7",
    kind: "photo",
    title: "In White & Gold",
    image: "/media/instagram/feed-white-saree.webp",
    alt: "Bride in a white and gold saree shown in a gold studio portrait",
    href: "https://www.instagram.com/pixelbeesphotography/p/CtOOH0tBDEx/",
    width: 1024,
    height: 1280,
  },
  {
    id: "ig8",
    kind: "photo",
    title: "The Garden Bride",
    image: "/media/instagram/feed-outdoor.webp",
    alt: "Bride in a yellow saree photographed among tropical greenery",
    href: "https://www.instagram.com/pixelbeesphotography/p/CvwUuwrheR9/",
    width: 1080,
    height: 1350,
  },
  {
    id: "ig9",
    kind: "photo",
    title: "Velvet & Silver",
    image: "/media/instagram/feed-velvet.webp",
    alt: "Bride in a deep velvet blouse and silver jewellery, lit from the side",
    href: "https://www.instagram.com/pixelbeesphotography/p/CyoMjcABXcY/",
    width: 1080,
    height: 1350,
  },
  {
    id: "ig10",
    kind: "photo",
    title: "Silver Light",
    image: "/media/instagram/feed-silver.webp",
    alt: "Close-up bridal portrait with silver jewellery and a jeweled headpiece",
    href: "https://www.instagram.com/pixelbeesphotography/p/CvzZSSOB2zy/",
    width: 1080,
    height: 1350,
  },
  {
    id: "ig11",
    kind: "photo",
    title: "Blossom Bride",
    image: "/media/instagram/feed-blossom.webp",
    alt: "Bride in a pink and green silk saree standing beside flowering shrubs",
    href: "https://www.instagram.com/pixelbeesphotography/p/CzDhTGaBQ59/",
    width: 1080,
    height: 1350,
  },
  {
    id: "ig12",
    kind: "photo",
    title: "The Celebration",
    image: "/media/instagram/feed-celebration.webp",
    alt: "Guests in colourful wedding attire gathered for a group photograph",
    href: "https://www.instagram.com/pixelbeesphotography/p/CqDYrIavEir/",
    width: 1440,
    height: 809,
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
