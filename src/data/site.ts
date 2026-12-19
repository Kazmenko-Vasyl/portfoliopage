export const NAME = "Vasyl Kazmenko";
/** Registered on the Google Business Profile. Google cross-checks this against
 *  the site, so the two have to match exactly. */
export const BUSINESS = "Kazmenko Web Development";
/** Where the business profile says it works. */
export const AREA = "Feasterville-Trevose, PA";
export const ROLE = "software developer @ fiserv";
export const TAGLINE = "I help you build your brand and scale your business.";
export const SCROLL_HEADLINE = "What’s the idea you can’t stop thinking about?";
export const SCROLL_RESPONSE = "Text me the rough version";

/** Decorative backdrop behind the hero, sitting under the code-rain reveal. */
export const HERO_BACKDROP = "/hero.webp";

/** Background-removed portrait you land on at the end of the name portal. */
export const PORTRAIT = "/portrait.webp";

export interface Project {
  index: string;
  shortTitle?: string;
  title: string;
  description: string;
  tags: string[];
  url: string;
  /** 16:10 screenshot in public/. Omit to fall back to the striped placeholder. */
  shot?: string;
}

export const PROJECTS: Project[] = [
  {
    index: "001",
    title: "Woodi Bed",
    description:
      "A Philadelphia woodworking studio that needed a storefront worthy of the craft. A product catalogue they add to themselves, a quarter-second load, and room to grow without a redesign.",
    tags: ["online store", "product catalogue", "fast"],
    url: "https://woodi-bed.com/",
    shot: "/work-woodi.webp",
  },
  {
    index: "002",
    title: "Löyly USA",
    shortTitle: "Löyly",
    description:
      "A rental business that lives or dies on bookings. Real availability, card payments, automatic confirmations, and an admin area the owners run it from — a booking platform, not a page with a form on it.",
    tags: ["booking platform", "payments", "admin area"],
    url: "https://www.loylyusa.com/",
    shot: "/work-loyly.webp",
  },
  {
    index: "003",
    title: "Marchuk Law",
    shortTitle: "Marchuk",
    description:
      "A law firm where trust is the entire pitch. Plain structure, credible design, and two clicks from visitor to booked consultation.",
    tags: ["lead generation", "local search"],
    url: "https://www.marchuklaw.com/",
    shot: "/work-marchuk.webp",
  },
  {
    index: "004",
    title: "Improve LLC",
    shortTitle: "Improve",
    description:
      "Philadelphia families can explore in-person and virtual therapy for their children and apply online. Parents and guardians can opt in to session updates by text or email.",
    tags: ["pediatric therapy", "online applications", "SMS updates"],
    url: "https://improve.llc/",
    shot: "/work-improve.webp",
  },
];

export interface Tier {
  name: string;
  /** Shown as "from $X" — the floor, not the quote. */
  from: string;
  blurb: string;
  includes: string[];
  /** Visually lead with this one. */
  featured?: boolean;
}

// Edit these to taste — this array is the only place prices live.
export const PRICING: Tier[] = [
  {
    name: "Website",
    from: "$800",
    blurb: "A site that explains the business and brings the enquiries in.",
    includes: [
      "Designed around your brand, not a template",
      "Your words and photos, arranged properly",
      "Set up for Google and local search",
      "Live in about two weeks",
    ],
  },
  {
    name: "Site that does the work",
    from: "$2,500",
    blurb: "When the site has to take money, fill a calendar or run a catalogue.",
    includes: [
      "Payments, bookings or an online store",
      "An admin area you run it from",
      "Automatic confirmations and notifications",
      "Built to add products, pages and features later",
    ],
    featured: true,
  },
  {
    name: "Custom system",
    from: "$6,000",
    blurb:
      "Software built for how your business actually works — when nothing off the shelf fits.",
    includes: [
      "CRMs, portals, internal tools, scheduling platforms",
      "Accounts, roles and permissions",
      "Reporting you can act on",
      "Built to be handed over, extended and maintained",
    ],
  },
];

/** Reassurance strip under the pricing tiers. */
export const PRICING_PROMISES: string[] = [
  "No monthly fee to me",
  "No hidden costs",
  "One price, agreed up front",
  "Yours to keep — no lock-in",
];

/** The "person behind it" facts grid. */
export const FACTS: { label: string; value: string }[] = [
  { label: "day job", value: "Software developer at Fiserv" },
  { label: "i build", value: "Websites and custom software" },
  { label: "so far", value: "Retail, rentals, law, nonprofit" },
  { label: "you get", value: "One developer, start to finish" },
];

export const PHONE = "267-902-9839";
/** tel: links need the digits only, with country code. */
export const PHONE_HREF = "tel:+12679029839";

export const CONTACT = {
  email: "kazmenkodevsolution@gmail.com",
  github: "https://github.com/Kazmenko-Vasyl",
  linkedin: "https://www.linkedin.com/in/vasyl-kazmenko-4172ab1a6/",
};
