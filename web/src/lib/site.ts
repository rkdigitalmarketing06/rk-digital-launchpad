export const SITE = {
  name: "RK Digital Marketing",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://rkdigitalmarketing.co.in").replace(/\/$/, ""),
  phone: "+91 9952060354",
  phoneHref: "tel:+919952060354",
  whatsapp: "https://wa.me/919952060354",
  email: "rkdigitalmarketing06@gmail.com",
  location: "Tamil Nadu, India",
  country: "India",
  instagram: "https://www.instagram.com/lets_groww_digitally",
  facebook: "https://www.facebook.com/share/1C1wDz8VtR/",
  remoteNote:
    "RK Digital Marketing is based in India and works with clients in the USA, UK, Australia, UAE and Canada remotely, over email, video calls and shared project tools.",
  apiBase: (process.env.NEXT_PUBLIC_API_BASE || "").replace(/\/$/, ""),
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const NAV: NavItem[] = [
  {
    label: "Services",
    href: "/#services",
    children: [
      { label: "Website Development", href: "/website-development" },
      { label: "Static Websites", href: "/static-website-development" },
      { label: "Dynamic Websites", href: "/dynamic-website-development" },
      { label: "Ecommerce Development", href: "/ecommerce-development" },
      { label: "SEO Services", href: "/seo-services" },
      { label: "Technical SEO", href: "/technical-seo" },
      { label: "Social Media Management", href: "/social-media-management" },
      { label: "Creative Designing & Reels", href: "/creative-designing" },
      { label: "Meta Ads Management", href: "/meta-ads-management" },
      { label: "Lead Generation", href: "/lead-generation" },
    ],
  },
  {
    label: "Countries",
    href: "/#countries",
    children: [
      { label: "USA", href: "/usa-digital-marketing" },
      { label: "United Kingdom", href: "/uk-digital-marketing" },
      { label: "Australia", href: "/australia-digital-marketing" },
      { label: "UAE", href: "/uae-digital-marketing" },
      { label: "Canada", href: "/canada-digital-marketing" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SERVICE_OPTIONS = [
  "Website Development",
  "SEO",
  "Social Media Management",
  "Creative Designing",
  "Meta Ads",
  "Ecommerce Development",
  "Complete Digital Marketing",
] as const;

export const COUNTRY_OPTIONS = ["United States", "United Kingdom", "Australia", "United Arab Emirates", "Canada", "India", "Other"] as const;

export const BUDGET_OPTIONS = [
  "Under $500 / month",
  "$500 – $1,000 / month",
  "$1,000 – $2,500 / month",
  "$2,500 – $5,000 / month",
  "$5,000+ / month",
  "One-time project",
  "Not sure yet",
] as const;

export const CONTACT_METHODS = ["Email", "WhatsApp", "Phone call", "Video call (Zoom / Google Meet)"] as const;
