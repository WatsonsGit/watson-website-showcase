/**
 * Garden of Edenville Labs — app showcase data.
 *
 * Single source of truth for every card on /garden AND every logo orbiting the
 * Edenville Labs mark in the hero. Edit this file to add, update, or retire
 * apps. The page and the orbit both render directly from this array.
 *
 * Status ladder: Idea → Building → Beta → Live → Sunset.
 * Past/dead projects keep a Sunset entry rather than being deleted.
 *
 * Stages map to colors in the page:
 *   Idea     → blue
 *   Building → gold
 *   Beta     → green
 *   Live     → green-light
 *   Sunset   → faint gray
 */

export type GardenStatus = "Idea" | "Building" | "Beta" | "Live" | "Sunset";

/** How an app is grouped in the roster. */
export type GardenCategory = "Product" | "Client" | "Internal";

/**
 * Per-app commerce layer. Each app declares exactly one `kind`.
 *
 * v1 takes money with ZERO backend:
 *   - "stripe"   → a Stripe Payment Link (https://buy.stripe.com/...), a plain
 *                  outbound button. No SDK, no webhook, no DB needed.
 *   - "appStore" → an apps.apple.com deep link, a plain outbound button.
 * Internal routes power the soft CTAs:
 *   - "waitlist" → internal link (defaults to /undivided, the Beehiiv funnel).
 *   - "contact"  → internal link, mailto:, or an external https site.
 *   - "comingSoon" → a static, non-clickable badge. This is the safe default.
 *
 * Apple bright line (Guideline 3.1.1): selling web access via Stripe in the
 * browser is always allowed. Keep any iOS app a free companion.
 *
 * Upgrade path (no rework): set `priceId` on a "stripe" entry to route through
 * the dormant /api/checkout once STRIPE_SECRET_KEY exists.
 */
export type AppCommerce =
  | {
      kind: "appStore";
      appStoreUrl?: string;
      label?: string;
      webPaymentLink?: string;
      webLabel?: string;
    }
  | {
      kind: "stripe";
      paymentLink?: string;
      priceId?: string;
      mode?: "payment" | "subscription";
      price?: string;
      label?: string;
    }
  | { kind: "waitlist"; href?: string; label?: string }
  | { kind: "contact"; href: string; label?: string }
  | { kind: "comingSoon"; label?: string };

export type GardenApp = {
  slug: string;
  name: string;
  status: GardenStatus;
  category: GardenCategory;
  icon: string; // letter glyph fallback when no logo exists
  /** Path under /public to the app's logo. Absent → the icon glyph is used. */
  logo?: string;
  pitch: string; // one-line promise (card)
  blurb: string; // 2-3 sentence overview (detail view)
  metric: string; // headline number or short tag
  metricLabel: string; // short clarifier under the metric
  commerce?: AppCommerce;
  /** Legacy single link. Used only when `commerce` is unset. */
  link: { label: string; href: string } | null;
};

export const gardenApps: GardenApp[] = [
  {
    slug: "chatfill-pdf",
    name: "ChatFill PDF",
    status: "Beta",
    category: "Product",
    icon: "P",
    logo: "/garden/logos/chatfill.png",
    pitch: "Fill any PDF form by chatting with it. Snap a doc, answer in plain English, done.",
    blurb:
      "Snap any PDF form, answer a few questions in plain English, and ChatFill writes the document for you. Built on Claude, it turns dense government and business forms into a short conversation. Live on TestFlight, App Store next.",
    metric: "TestFlight",
    metricLabel: "shipping now",
    commerce: { kind: "appStore", label: "App Store soon" },
    link: { label: "App Store soon", href: "/edenville#book" },
  },
  {
    slug: "happy-hour-finance",
    name: "Happy Hour Finance",
    status: "Building",
    category: "Product",
    icon: "H",
    logo: "/garden/logos/happy-hour.svg",
    pitch: "Personal finance that actually makes sense of your money. Built on Lunch Money data.",
    blurb:
      "Personal finance that finally makes sense of your money. It reads your Lunch Money data and explains where your cash actually goes, in language a human understands. Currently syncing thousands of transactions in private build.",
    metric: "8,368",
    metricLabel: "txns synced",
    commerce: { kind: "waitlist", href: "/undivided", label: "Join waitlist" },
    link: { label: "Join waitlist", href: "/undivided" },
  },
  {
    slug: "my-parents",
    name: "My Parents",
    status: "Beta",
    category: "Product",
    icon: "M",
    logo: "/garden/logos/my-parents.svg",
    pitch: "A private family health hub for the people caring for aging parents.",
    blurb:
      "A private family health hub for the people caring for aging parents. Unified medical records, automatic weekly sync, plain-English explanations of lab results, a shared appointment calendar, and an emergency manifest, so siblings stay on the same page.",
    metric: "Private",
    metricLabel: "family build",
    commerce: { kind: "comingSoon", label: "Private beta" },
    link: null,
  },
  {
    slug: "replica-crm",
    name: "Replica CRM",
    status: "Live",
    category: "Internal",
    icon: "R",
    logo: "/garden/logos/replica-crm.svg",
    pitch: "The deal pipeline that runs my real estate business. Built for one, sharpened by 845 deals.",
    blurb:
      "The deal pipeline that runs my real estate business. It enriches buyer leads, tracks every property, and remembers what I would forget. Built for one operator, sharpened across 845 deals and $716K in tracked fees.",
    metric: "$716K",
    metricLabel: "profit tracked",
    commerce: { kind: "contact", href: "/edenville", label: "Case study" },
    link: { label: "Case study", href: "/edenville" },
  },
  {
    slug: "clave",
    name: "CLAVE",
    status: "Beta",
    category: "Product",
    icon: "C",
    pitch: "Swaps muddy room audio in a dance video for the clean studio track. Out comes a 9:16 reel.",
    blurb:
      "Drop in a dance video shot on a phone and the muddy room audio gets swapped for the clean studio track, perfectly synced. Out comes a share-ready 9:16 reel. The tool I built so my own dance content stopped sounding like a gym.",
    metric: "9:16",
    metricLabel: "reel engine",
    commerce: { kind: "waitlist", href: "/undivided", label: "Watch demo" },
    link: { label: "Watch demo", href: "/undivided" },
  },
  {
    slug: "covenant-homes",
    name: "Covenant Homes Philly",
    status: "Live",
    category: "Client",
    icon: "C",
    logo: "/garden/logos/covenant.png",
    pitch: "The cash-home-buyer site for my Philadelphia real estate operation.",
    blurb:
      "The cash-home-buyer site for my Philadelphia real estate operation. It turns motivated-seller traffic into booked conversations, with the messaging and lead capture tuned for homeowners who need to sell fast.",
    metric: "Live",
    metricLabel: "lead gen site",
    commerce: { kind: "contact", href: "https://covenanthomesphilly.com", label: "Visit site" },
    link: null,
  },
  {
    slug: "pwbh-leadgen",
    name: "PWBH Lead Gen",
    status: "Live",
    category: "Client",
    icon: "P",
    logo: "/garden/logos/pwbh.png",
    pitch: "A full lead-generation engine for a Philadelphia home-buying client.",
    blurb:
      "A full lead-generation engine for a Philadelphia home-buying client: paid acquisition, a CRM that scores and routes leads, plus voice and SMS follow-up that books appointments without a full sales team.",
    metric: "Client",
    metricLabel: "engagement",
    commerce: { kind: "contact", href: "/edenville", label: "Work with me" },
    link: null,
  },
  {
    slug: "indy-estimator",
    name: "Indy On-Demand Estimator",
    status: "Building",
    category: "Client",
    icon: "I",
    pitch: "HVAC plans in, AI material estimates and a clean proposal out, in minutes.",
    blurb:
      "An HVAC contractor uploads job plans and the app returns AI-generated material estimates and a clean proposal in minutes, not the evenings the owner used to lose to spreadsheets.",
    metric: "HVAC",
    metricLabel: "estimator",
    commerce: { kind: "comingSoon", label: "In build" },
    link: null,
  },
  {
    slug: "althea-vida",
    name: "Althea Vida",
    status: "Live",
    category: "Client",
    icon: "A",
    logo: "/garden/logos/althea-vida.png",
    pitch: "A calm, fast site for a juice and wellness-retreat brand.",
    blurb:
      "A calm, fast site for a juice and wellness-retreat brand. Built to turn first-time visitors into bookings, deployed lean on the edge so it loads instantly.",
    metric: "Live",
    metricLabel: "wellness brand",
    commerce: { kind: "contact", href: "https://altheavida.com", label: "Visit site" },
    link: null,
  },
  {
    slug: "lpm-mission-control",
    name: "LPM Mission Control",
    status: "Live",
    category: "Internal",
    icon: "L",
    logo: "/garden/logos/lpm.svg",
    pitch: "My personal operating system, where the AI chief of staff and agent team run the day.",
    blurb:
      "My personal operating system: the dashboard where my AI chief of staff and agent team run the day. Priorities, analytics, memory, and org charts for a one-person company that runs like a firm.",
    metric: "Daily",
    metricLabel: "ops cockpit",
    commerce: { kind: "comingSoon", label: "Internal" },
    link: null,
  },
];
