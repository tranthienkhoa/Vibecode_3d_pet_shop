export interface SiteFeature {
  icon: "box" | "palette" | "truck";
  title: string;
  description: string;
}

export interface SocialLink {
  href: string;
  label: string;
}

export const siteConfig = {
  siteName: "3D Pet Shop",
  tagline: "Custom 3D Printed Pet Figurines",
  description:
    "Custom 3D printed pet figurines crafted from your favorite pet photos in eco-friendly matte PLA.",
  footerTagline:
    "Custom 3D printed pet figurines sculpted and hand-finished with care for pet lovers everywhere.",
  footerPromise:
    "30-day happiness guarantee · Free 3D sculpt proof before printing · Plant-based matte PLA",
  footerBottomNote: "Handcrafted 3D Printed Keepsakes",

  logo: {
    icon: "paw-print" as const,
    text: "3D Pet Shop",
  },

  colors: {
    background: "#fff8f0",
    foreground: "#2b2118",
    card: "#ffffff",
    primary: "#ff6b35",
    primaryHover: "#f3632d",
    primaryForeground: "#2b2118",
    primaryContainer: "#ffede8",
    onPrimaryContainer: "#832600",
    secondary: "#f7f0e8",
    mutedForeground: "#695c51",
    border: "#e8e1da",
    sage: "#7a9b76",
  },

  fonts: {
    heading: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
    body: '"Inter", ui-sans-serif, system-ui, sans-serif',
  },

  currency: {
    code: "USD",
    symbol: "$",
  },

  contactEmail: "hello@3dpetshop.com",

  socialLinks: [
    { href: "https://instagram.com", label: "Instagram" },
    { href: "https://tiktok.com", label: "TikTok" },
    { href: "https://facebook.com", label: "Facebook" },
  ] satisfies SocialLink[],

  heroBadge: "4.9 ★ from 2,400+ pet parents",
  heroTitle: "Custom 3D Pet Figurines",
  heroDescription:
    "Turn your pet photo into a cute 3D printed figurine. Crafted in eco-friendly matte PLA to capture every ear tilt, whisker, and wagging tail.",
  heroPrimaryCta: "Shop Now",
  heroSecondaryCta: "Upload Pet Photo",
  heroImage:
    "https://images.unsplash.com/photo-1597633544424-4da83804df40?auto=format&fit=crop&w=1000&q=80",
  heroImageAlt: "Cute Corgi pet figurine inspiration",

  features: [
    {
      icon: "box",
      title: "Free 3D Sculpt Proof",
      description: "Preview and approve your 3D model before we print.",
    },
    {
      icon: "palette",
      title: "Eco-Friendly Matte PLA",
      description: "Fine 0.05mm precision detail with smooth satin finish.",
    },
    {
      icon: "truck",
      title: "Insured Studio Delivery",
      description: "Cushioned keepsake boxes shipped safely to your door.",
    },
  ] satisfies SiteFeature[],

  catalogTitle: "Signature Pet Figurines",
  catalogSubtitle: "10cm eco-friendly PLA figurines crafted to order",
  categories: ["All", "Dog", "Cat", "Other"] as const,

  productDetail: {
    rating: "4.9",
    craftNotePrefix: "Hand-finished",
    craftNoteSuffix: "keepsake",
    guarantees: [
      "Free 3D digital proof before printing",
      "Ships in 5–7 business days from our studio",
      "30-day replacement guarantee",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
