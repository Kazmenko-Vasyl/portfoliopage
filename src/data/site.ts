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

export const PORTRAIT = "/vasyl-portrait.jpg";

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
      "A Philadelphia woodworking studio can now publish a new design as soon as it leaves the workshop. I built a storefront with a catalog the team can update themselves.",
    tags: ["online store", "product catalog", "self-service"],
    url: "https://woodi-bed.com/",
    shot: "/work-woodi.webp",
  },
  {
    index: "002",
    title: "Löyly USA",
    shortTitle: "Löyly",
    description:
      "I built a booking system for a mobile sauna rental business. Customers can reserve a date and pay online. The owners manage those reservations in one place.",
    tags: ["booking platform", "payments", "admin area"],
    url: "https://www.loylyusa.com/",
    shot: "/work-loyly.webp",
  },
  {
    index: "003",
    title: "Marchuk Law",
    shortTitle: "Marchuk",
    description:
      "Someone looking for a lawyer needs to know whether the firm handles their case. I organized the site around practice areas and made it easy to request a consultation.",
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
    name: "Simple site",
    from: "$200",
    blurb: "A few sections that say who you are and how to reach you.",
    includes: [
      "One page, or a handful of sections",
      "Your words and photos, arranged properly",
      "Set up for Google and link previews",
      "Live in about a week",
    ],
  },
  {
    name: "Business website",
    from: "$500",
    blurb: "The full site — everything a customer needs before they get in touch.",
    includes: [
      "Several pages, designed for your brand",
      "Local search and analytics from day one",
      "Contact and enquiry forms",
      "You can edit the content yourself",
    ],
    featured: true,
  },
  {
    name: "Store or booking",
    from: "$1,000+",
    blurb: "When the site has to take money or manage a calendar.",
    includes: [
      "Payments, availability or a product catalogue",
      "An admin area to run it day to day",
      "Automatic confirmation emails",
      "Built to add products and pages later",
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
export const SMS_HREF = PHONE_HREF.replace(/^tel:/, "sms:");

// Manually verified from the Google Business Profile on 2026-12-21.
export const GOOGLE_REVIEWS = { rating: 5, count: 6 };

export const CONTACT = {
  google: "https://share.google/4JfkUXCfzfy0hdPRQ",
  email: "kazmenkodevsolution@gmail.com",
  github: "https://github.com/Kazmenko-Vasyl",
  linkedin: "https://www.linkedin.com/in/vasyl-kazmenko-4172ab1a6/",
};
