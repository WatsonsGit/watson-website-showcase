import type { Metadata } from "next";
import Image from "next/image";
import { Nav, Footer } from "@/components/layout";
import {
  CornerAccent,
  GradientBar,
  SectionTag,
  CTAButton,
  CategoryPill,
} from "@/components/ui";
import HeroVideo from "@/components/sections/HeroVideo";
import BiancaAvatar from "@/components/sections/BiancaAvatar";
import { danceOffers } from "@/data/dance-offers";

export const metadata: Metadata = {
  title: "Dance With Watson | Private Bachata + Salsa Lessons",
  description:
    "Dance With Watson — Private bachata and salsa coaching with Watson Saintsulne. Online or in-person in Philadelphia. Solo or couple. Single sessions and 4-packs.",
  alternates: { canonical: "/dance" },
  openGraph: {
    title: "Dance With Watson | Private Bachata + Salsa Lessons",
    description:
      "Dance With Watson. Private bachata and salsa coaching with Watson Saintsulne. Online or in-person in Philadelphia.",
    url: "/dance",
    type: "website",
  },
};

const CAL_URL = danceOffers.discovery;

type EventLink = { label: string; href: string };
type DanceEvent = {
  date: string;
  dayLabel: string;
  title: string;
  time: string;
  venue: string;
  topics: string[];
  pricing: string;
  note: string | null;
  links: EventLink[];
  flyer?: { src: string; alt: string };
};

const allEvents: DanceEvent[] = [
  {
    date: "2026-09-11",
    dayLabel: "FRI · SEP 11",
    title: "Friday Latin Night — Dance Lessons by Watson",
    time: "Doors 8:00 PM · Open-level Salsa lesson 8:15 PM – 9:15 PM with Watson · Dancing til 2:00 AM",
    venue: "Atrium Dance Studio · 4721 N Crescent Blvd, Pennsauken, NJ 08110",
    topics: [
      "Open-level Salsa lesson 8:15 PM – 9:15 PM with Watson",
      "Music by DJ Miguel Lebron · dancing til 2 AM · complimentary buffet · mixers, water & snacks for sale",
    ],
    pricing: "$20 entry · Dress to impress",
    note: "Call (609) 790-2494 for reservations before 3 PM Friday. Tables held until 9:30 PM.",
    links: [],
    flyer: {
      src: "/images/events/friday-latin-night-2026-09-11.jpg",
      alt: "Friday Latin Night flyer for September 11 at Atrium Dance Studio in Pennsauken NJ — Watson teaches the open-level salsa lesson at 8:15 PM with music by DJ Miguel Lebron",
    },
  },
  {
    date: "2026-06-11",
    dayLabel: "THU · JUN 11",
    title: "Bachata Thursdays",
    time: "Bachata lesson 10:00 PM – 11:00 PM with Watson · Dancing til 2:00 AM",
    venue: "National Mechanics · 22 S 3rd St, Philadelphia",
    topics: [
      "Bachata lesson 10:00 PM – 11:00 PM with Watson",
      "80% Bachata · 20% Salsa · DJ Carlos & DJ Kevin · dancing til 2 AM",
    ],
    pricing: "$12 cover · 21+",
    note: "Celebrating Devon & Ricardo's pre-wedding and Michelle's birthday. Best Thursday Latin Night in Philly — 10th year.",
    links: [
      { label: "@dancerepublicphilly", href: "https://www.instagram.com/dancerepublicphilly" },
    ],
    flyer: {
      src: "/images/events/bachata-thursdays-2026-06-11.jpg",
      alt: "Bachata Thursdays flyer for June 11 at National Mechanics — Watson teaches the bachata lesson at 10 PM celebrating Devon & Ricardo's pre-wedding and Michelle's birthday with DJs Carlos and Kevin",
    },
  },
  {
    date: "2026-06-04",
    dayLabel: "THU · JUN 4",
    title: "Bachata Thursdays — Josh + Karla's Birthdays",
    time: "Bachata lesson 10:00 PM – 11:00 PM with Watson · Dancing til 2:00 AM",
    venue: "National Mechanics · 22 S 3rd St, Philadelphia",
    topics: [
      "Bachata lesson 10:00 PM – 11:00 PM with Watson",
      "Performances by Mambolab · 80% Bachata · 20% Salsa · DJ Carlos & DJ Kevin · dancing til 2 AM",
    ],
    pricing: "$12 cover · 21+",
    note: "Celebrating Josh + Karla's birthdays. Best Thursday Latin Night in Philly — 10th year.",
    links: [
      { label: "@dancerepublicphilly", href: "https://www.instagram.com/dancerepublicphilly" },
    ],
    flyer: {
      src: "/images/events/bachata-thursdays-2026-06-04.jpg",
      alt: "Bachata Thursdays flyer for June 4 at National Mechanics — Watson teaches bachata lesson at 10 PM with performances by Mambolab and DJs Carlos and Kevin",
    },
  },
  {
    date: "2026-06-05",
    dayLabel: "FRI · JUN 5",
    title: "Friday Latin Night — Dance Lessons by Watson",
    time: "Doors 8:00 PM · Open-level Salsa lesson 8:15 PM – 9:15 PM with Watson · Dancing til 2:00 AM",
    venue: "Atrium Dance Studio · 4721 N Crescent Blvd, Pennsauken, NJ 08110",
    topics: [
      "Open-level Salsa lesson 8:15 PM – 9:15 PM with Watson",
      "Music by DJ Dro · dancing til 2 AM · complimentary buffet · mixers, water & snacks for sale",
    ],
    pricing: "$20 entry · Dress to impress",
    note: "Call for reservations before 6 PM Friday.",
    links: [],
    flyer: {
      src: "/images/events/friday-latin-night-2026-06-05.jpg",
      alt: "Friday Latin Night flyer for June 5 at Atrium Dance Studio Pennsauken NJ — Watson teaches open-level salsa lesson 8:15 PM with music by DJ Dro",
    },
  },
  {
    date: "2026-06-06",
    dayLabel: "SAT · JUN 6",
    title: "Brunch & Bachata — Brown's Test Kitchen 4-Year Anniversary",
    time: "Bachata lesson 12:00 PM – 1:00 PM with Watson · Event 12:00 PM – 4:00 PM",
    venue: "Triple Bottom Brewing · 915 Spring Garden St, Philadelphia, PA 19123",
    topics: [
      "Bachata lesson 12:00 PM – 1:00 PM with Watson",
      "Brunch bites · DJ social dancing · live performances by Bachateras Philly & KO Mambo Ladies",
    ],
    pricing: "$5 early bird · $10 advance · $15 week-of · $20 day-of · Under 21 with guardian",
    note: "Brown's Test Kitchen 4-year anniversary. Brunch bites and Triple Bottom Brewing beverages available for purchase. No refunds.",
    links: [
      { label: "Get tickets on Eventbrite", href: "https://www.eventbrite.com/e/4-year-anniversary-brunch-with-brownstestkitchen-brunch-bachata-tickets-1989747854395" },
      { label: "@brownstestkitchen", href: "https://www.instagram.com/brownstestkitchen" },
    ],
    flyer: {
      src: "/images/events/brunch-bachata-2026-06-06.jpg",
      alt: "Brunch & Bachata flyer for June 6 at Triple Bottom Brewing — Watson teaches a bachata lesson 12 to 1 PM at Brown's Test Kitchen 4-year anniversary",
    },
  },
];

const todayStr = (() => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
})();
const upcomingEvents = allEvents
  .filter((e) => e.date >= todayStr)
  .sort((a, b) => a.date.localeCompare(b.date));

const otherServices: { name: string; rate: string; note?: string }[] = [
  { name: "Private Group Class", rate: "$150/hr", note: "Up to 4 people. +$25 per additional student" },
  { name: "Congress / Festival Workshop", rate: "$250", note: "Per workshop" },
  { name: "Salsa / Bachata Performance", rate: "$350", note: "Per show" },
  { name: "Choreography Package", rate: "$995", note: "Includes 4 private coaching sessions" },
  { name: "Travel Time", rate: "$25/hr", note: "Outside Philadelphia" },
  { name: "Event Attendance", rate: "$50/hr", note: "Hourly rate" },
  { name: "Promotional Advertisements", rate: "$150", note: "Per ad" },
  { name: "Venue Cost", rate: "Varies", note: "Determined by location" },
];

const pricingTiers = [
  {
    name: "Single Online Lesson",
    pillVariant: "online" as const,
    pillLabel: "ONLINE",
    price: "$100",
    sub: "60 minutes. Solo or couple.",
    bullets: [
      "Live private session",
      "Bachata or salsa, your choice",
      "Lifetime access to lesson recording",
    ],
    bachataHref: danceOffers.bachata.online,
    salsaHref: danceOffers.salsa.online,
    featured: false,
  },
  {
    name: "Single In-Person Lesson",
    pillVariant: "inperson" as const,
    pillLabel: "IN-PERSON · PHILLY",
    price: "$150",
    sub: "60 minutes. Solo or couple.",
    bullets: [
      "Studio space in Philadelphia provided",
      "Bachata or salsa, your choice",
      "In-person feedback and partnering",
    ],
    bachataHref: danceOffers.bachata.inPerson,
    salsaHref: danceOffers.salsa.inPerson,
    featured: false,
  },
  {
    name: "Online 4-Pack",
    pillVariant: "online" as const,
    pillLabel: "BEST VALUE · ONLINE",
    price: "$340",
    sub: "Save $60 (15% off). $85 per lesson.",
    bullets: [
      "4 private 60-min sessions",
      "Use within 90 days",
      "Solo or couple, mix bachata + salsa",
      "All sessions recorded",
    ],
    bachataHref: danceOffers.bachata.onlinePack,
    salsaHref: danceOffers.salsa.onlinePack,
    featured: true,
  },
  {
    name: "In-Person 4-Pack",
    pillVariant: "inperson" as const,
    pillLabel: "BEST VALUE · IN-PERSON",
    price: "$500",
    sub: "Save $100. $125 per lesson.",
    bullets: [
      "4 private 60-min sessions in Philly",
      "Use within 90 days",
      "Solo or couple, mix bachata + salsa",
      "Studio space provided",
    ],
    bachataHref: danceOffers.bachata.inPersonPack,
    salsaHref: danceOffers.salsa.inPersonPack,
    featured: false,
  },
];

const testimonials = [
  {
    quote:
      "Watson made bachata feel possible. After two sessions I stopped freezing on the floor and started actually leading.",
    name: "Marcus T.",
    note: "Bachata · Online",
  },
  {
    quote:
      "We booked the in-person 4-pack for our wedding first dance. Patient, technical, and our song never felt better.",
    name: "Jordan and Renée",
    note: "Wedding Choreography · Philly",
  },
  {
    quote:
      "The way he breaks down On2 timing finally clicked for me. Six years of classes and this is the first time it stuck.",
    name: "Camille R.",
    note: "Salsa · Online",
  },
];

export default function DancePage() {
  return (
    <>
      <Nav />
      <main>
        {/* SECTION 1 — HERO */}
        <section
          className="crosshatch-bg"
          style={{
            backgroundColor: "var(--cream)",
            paddingTop: "120px",
            paddingBottom: "80px",
            paddingLeft: "24px",
            paddingRight: "24px",
          }}
        >
          <div
            className="relative mx-auto grid gap-10 md:gap-16 md:grid-cols-2 items-center"
            style={{ maxWidth: "1120px" }}
          >
            {/* Left: copy */}
            <div className="relative text-center md:text-left">
              <div className="flex justify-center md:justify-start">
                <SectionTag label="DANCE WITH WATSON · PRIVATE COACHING" />
              </div>
              <h1
                className="font-display"
                style={{
                  fontSize: "clamp(36px, 6vw, 60px)",
                  fontWeight: 700,
                  color: "var(--charcoal)",
                  letterSpacing: "-1.2px",
                  lineHeight: 1.05,
                  marginBottom: "16px",
                }}
              >
                Private Bachata <br />
                <span style={{ fontStyle: "italic", fontWeight: 500 }}>+ Salsa</span> Coaching
              </h1>
              <p
                className="font-tagline"
                style={{
                  fontStyle: "italic",
                  fontWeight: 400,
                  fontSize: "clamp(18px, 2.4vw, 22px)",
                  color: "var(--gold-dark)",
                  marginBottom: "20px",
                  lineHeight: 1.4,
                }}
              >
                With Watson Saintsulne. Philly + Online worldwide.
              </p>
              <p
                className="font-body"
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "var(--charcoal)",
                  letterSpacing: "0.3px",
                  marginBottom: "32px",
                  opacity: 0.78,
                }}
              >
                15+ years dancing. Teaching since 2012. Trained 300+ students.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <CTAButton variant="gradient" href="#style">
                  Book Your Lesson Today
                </CTAButton>
              </div>
              <div className="mt-6 space-y-2" aria-hidden>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <GradientBar width="48px" height={2} />
                  <span
                    className="font-tech"
                    style={{
                      fontSize: "11px",
                      letterSpacing: "2px",
                      color: "var(--ember)",
                      textTransform: "uppercase",
                    }}
                  >
                    Bachata · Salsa
                  </span>
                </div>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <GradientBar width="48px" height={2} />
                  <span
                    className="font-tech"
                    style={{
                      fontSize: "11px",
                      letterSpacing: "2px",
                      color: "var(--gold-dark)",
                      textTransform: "uppercase",
                    }}
                  >
                    Wedding First Dance · Sweet 16
                  </span>
                </div>
              </div>
            </div>

            {/* Right: hero video */}
            <HeroVideo
              src="/videos/watson-dance-reel.mp4"
              poster="/images/watson-dance-reel-poster.jpg"
              alt="Watson Saintsulne dancing salsa and bachata"
            />
          </div>
        </section>

        {/* SECTION 1B: FREE TUESDAY CLASS */}
        <section
          id="free-class"
          className="relative overflow-hidden"
          style={{
            backgroundColor: "var(--dark-bg)",
            padding: "88px 24px",
            scrollMarginTop: "80px",
          }}
        >
          {/* Warm ember glow behind the copy */}
          <div
            aria-hidden
            className="pointer-events-none absolute"
            style={{
              top: "-30%",
              left: "-10%",
              width: "70%",
              height: "160%",
              background:
                "radial-gradient(ellipse at center, rgba(173,80,56,0.22) 0%, rgba(173,80,56,0) 65%)",
            }}
          />
          <div
            className="relative mx-auto grid gap-12 md:gap-16 md:grid-cols-[1.25fr_1fr] items-center"
            style={{ maxWidth: "1120px" }}
          >
            {/* Left: invitation */}
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 justify-center md:justify-start mb-5">
                <span className="relative flex" style={{ width: "10px", height: "10px" }} aria-hidden>
                  <span
                    className="absolute inset-0 rounded-full animate-pulse-warm"
                    style={{ backgroundColor: "var(--ember-bright)", transform: "scale(2.2)" }}
                  />
                  <span
                    className="relative rounded-full"
                    style={{ width: "10px", height: "10px", backgroundColor: "var(--ember-bright)" }}
                  />
                </span>
                <span
                  className="font-body"
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "2.4px",
                    color: "var(--ember-light)",
                  }}
                >
                  Free · Live · Every Tuesday
                </span>
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(30px, 4.6vw, 48px)",
                  fontWeight: 600,
                  color: "var(--parchment)",
                  letterSpacing: "-0.8px",
                  lineHeight: 1.1,
                  marginBottom: "18px",
                }}
              >
                Free Salsa On2 Class,{" "}
                <span style={{ fontStyle: "italic", fontWeight: 500, color: "var(--gold-light)" }}>
                  Tuesdays at 7pm ET
                </span>
              </h2>
              <p
                className="font-tagline"
                style={{
                  fontStyle: "italic",
                  fontWeight: 400,
                  fontSize: "clamp(18px, 2.2vw, 22px)",
                  color: "var(--gold)",
                  lineHeight: 1.45,
                  marginBottom: "18px",
                }}
              >
                Taught live from One Holden Dance Studio in Philly. Streamed so you can join from anywhere.
              </p>
              <p
                className="font-body mx-auto md:mx-0"
                style={{
                  fontSize: "16px",
                  color: "#B8B2AA",
                  lineHeight: 1.65,
                  maxWidth: "520px",
                  marginBottom: "32px",
                }}
              >
                Footwork, technique and styling. No partner needed. Join the free Dance With Watson community and the class is on the calendar.
              </p>
              <div className="flex justify-center md:justify-start">
                <CTAButton
                  variant="gradient"
                  href="https://www.skool.com/dance-with-watson-9842/about"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join the Free Class
                </CTAButton>
              </div>
            </div>

            {/* Right: class card */}
            <div
              className="relative mx-auto w-full"
              style={{
                maxWidth: "420px",
                backgroundColor: "var(--dark-surface)",
                border: "1px solid var(--dark-border)",
                borderRadius: "6px",
                padding: "36px 32px",
                boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
              }}
            >
              <CornerAccent position="top-left" size={26} dark />
              <CornerAccent position="bottom-right" size={26} dark />
              <div
                className="font-mono"
                style={{
                  fontSize: "11px",
                  letterSpacing: "2px",
                  color: "var(--gold-dark)",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}
              >
                Weekly Class
              </div>
              <div
                className="font-display"
                style={{
                  fontSize: "30px",
                  fontWeight: 600,
                  color: "var(--parchment)",
                  letterSpacing: "-0.4px",
                  marginBottom: "22px",
                }}
              >
                Tuesday <span style={{ color: "var(--ember-light)" }}>·</span> 7pm ET
              </div>
              <GradientBar width="56px" height={2} />
              <dl className="mt-6 space-y-4">
                {[
                  { label: "Style", value: "Salsa On2 footwork, technique, styling" },
                  { label: "Studio", value: "One Holden Dance Studio, Philadelphia" },
                  { label: "Online", value: "Streamed live, join from anywhere" },
                  { label: "Cost", value: "Free with the Dance With Watson community" },
                ].map((row) => (
                  <div key={row.label} className="grid grid-cols-[76px_1fr] gap-3 items-baseline">
                    <dt
                      className="font-mono"
                      style={{
                        fontSize: "10px",
                        letterSpacing: "1.8px",
                        textTransform: "uppercase",
                        color: "var(--ember-light)",
                      }}
                    >
                      {row.label}
                    </dt>
                    <dd
                      className="font-body"
                      style={{ fontSize: "15px", color: "#D9D3CA", lineHeight: 1.5 }}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* SECTION 2 — STYLE SELECTOR */}
        <section
          id="style"
          style={{
            backgroundColor: "var(--warm-white)",
            padding: "96px 24px",
            scrollMarginTop: "80px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "1120px" }}>
            <div className="text-center mb-12 flex flex-col items-center">
              <SectionTag label="CHOOSE YOUR STYLE" />
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(28px, 4vw, 40px)",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  letterSpacing: "-0.6px",
                  marginTop: "8px",
                }}
              >
                What do you want to learn?
              </h2>
            </div>

            <div className="grid gap-8 md:gap-10 md:grid-cols-2">
              {/* Bachata card */}
              <div
                className="relative bg-white"
                style={{
                  padding: "40px 32px",
                  borderRadius: "6px",
                  border: "1px solid rgba(173,80,56,0.12)",
                  boxShadow: "0 4px 24px rgba(173,80,56,0.06)",
                }}
              >
                <CornerAccent position="top-left" size={24} />
                <CornerAccent position="bottom-right" size={24} />
                <div
                  className="font-mono mb-3"
                  style={{
                    fontSize: "11px",
                    letterSpacing: "2px",
                    color: "var(--ember)",
                    textTransform: "uppercase",
                  }}
                >
                  Style 01
                </div>
                <h3
                  className="font-display mb-4"
                  style={{
                    fontSize: "28px",
                    fontWeight: 600,
                    color: "var(--charcoal)",
                  }}
                >
                  Bachata
                </h3>
                <p
                  className="font-body mb-6"
                  style={{
                    fontSize: "16px",
                    color: "var(--charcoal)",
                    lineHeight: 1.65,
                    opacity: 0.82,
                  }}
                >
                  Body movement, connection, lead and follow. I teach Traditional Bachata with attention to fundamentals you can actually use on the social floor.
                </p>
                <a
                  href="#pricing"
                  className="font-body"
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "1.4px",
                    color: "var(--ember)",
                    textDecoration: "none",
                    borderBottom: "1.5px solid var(--ember)",
                    paddingBottom: "2px",
                  }}
                >
                  See Bachata pricing →
                </a>
              </div>

              {/* Salsa card */}
              <div
                className="relative bg-white"
                style={{
                  padding: "40px 32px",
                  borderRadius: "6px",
                  border: "1px solid rgba(196,165,116,0.18)",
                  boxShadow: "0 4px 24px rgba(196,165,116,0.08)",
                }}
              >
                <CornerAccent position="top-right" size={24} />
                <CornerAccent position="bottom-left" size={24} />
                <div
                  className="font-mono mb-3"
                  style={{
                    fontSize: "11px",
                    letterSpacing: "2px",
                    color: "var(--gold-dark)",
                    textTransform: "uppercase",
                  }}
                >
                  Style 02
                </div>
                <h3
                  className="font-display mb-4"
                  style={{
                    fontSize: "28px",
                    fontWeight: 600,
                    color: "var(--charcoal)",
                  }}
                >
                  Salsa
                </h3>
                <p
                  className="font-body mb-6"
                  style={{
                    fontSize: "16px",
                    color: "var(--charcoal)",
                    lineHeight: 1.65,
                    opacity: 0.82,
                  }}
                >
                  Salsa Romantica On2. Footwork, partnerwork, musicality. Beginner-friendly to advanced styling work.
                </p>
                <a
                  href="#pricing"
                  className="font-body"
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "1.4px",
                    color: "var(--gold-dark)",
                    textDecoration: "none",
                    borderBottom: "1.5px solid var(--gold-dark)",
                    paddingBottom: "2px",
                  }}
                >
                  See Salsa pricing →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — PRICING */}
        <section
          id="pricing"
          className="crosshatch-bg"
          style={{
            backgroundColor: "var(--cream)",
            padding: "96px 24px",
            scrollMarginTop: "80px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "1120px" }}>
            <div className="text-center mb-14 flex flex-col items-center">
              <SectionTag label="PRIVATE LESSON PRICING" />
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(28px, 4vw, 40px)",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  letterSpacing: "-0.6px",
                  marginTop: "8px",
                  marginBottom: "12px",
                }}
              >
                Simple Pricing. Real Coaching.
              </h2>
              <p
                className="font-tagline"
                style={{
                  fontSize: "18px",
                  fontStyle: "italic",
                  color: "var(--gold-dark)",
                  maxWidth: "560px",
                  lineHeight: 1.5,
                }}
              >
                Same rates whether you&apos;re learning bachata or salsa. Solo or with a partner.
              </p>
            </div>

            <div className="grid gap-6 md:gap-8 md:grid-cols-2">
              {pricingTiers.map((tier) => (
                <div
                  key={tier.name}
                  className="relative bg-white flex flex-col"
                  style={{
                    padding: "36px 32px",
                    borderRadius: "6px",
                    border: tier.featured
                      ? "1.5px solid var(--ember)"
                      : "1px solid rgba(173,80,56,0.12)",
                    boxShadow: tier.featured
                      ? "0 8px 32px rgba(173,80,56,0.18)"
                      : "0 4px 18px rgba(173,80,56,0.05)",
                  }}
                >
                  <CornerAccent position="top-left" size={22} />
                  <CornerAccent position="bottom-right" size={22} />

                  {tier.featured && (
                    <div
                      className="absolute"
                      style={{
                        top: "-12px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: "linear-gradient(135deg, #AD5038, #C4A574)",
                        color: "#fff",
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        padding: "5px 14px",
                        borderRadius: "12px",
                      }}
                    >
                      Best Value
                    </div>
                  )}

                  <CategoryPill
                    category={tier.pillVariant === "online" ? "philosophy" : "take-action"}
                    text={tier.pillLabel}
                    className="mb-4 self-start"
                  />

                  <h3
                    className="font-display"
                    style={{
                      fontSize: "22px",
                      fontWeight: 600,
                      color: "var(--charcoal)",
                      marginBottom: "8px",
                    }}
                  >
                    {tier.name}
                  </h3>

                  <div
                    className="font-display"
                    style={{
                      fontSize: "48px",
                      fontWeight: 700,
                      backgroundImage: "linear-gradient(135deg, #AD5038, #C4A574)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      lineHeight: 1.1,
                      marginBottom: "4px",
                    }}
                  >
                    {tier.price}
                  </div>
                  <p
                    className="font-body"
                    style={{
                      fontSize: "13px",
                      color: "var(--charcoal)",
                      opacity: 0.7,
                      marginBottom: "20px",
                    }}
                  >
                    {tier.sub}
                  </p>

                  <ul className="mb-8 space-y-2">
                    {tier.bullets.map((b) => (
                      <li
                        key={b}
                        className="font-body flex gap-2"
                        style={{
                          fontSize: "14px",
                          color: "var(--charcoal)",
                          lineHeight: 1.55,
                          opacity: 0.85,
                        }}
                      >
                        <span style={{ color: "var(--ember)", fontWeight: 700 }}>·</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-2">
                    <CTAButton
                      variant={tier.featured ? "gradient" : "ember"}
                      href={tier.bachataHref}
                      className="!w-full !block"
                    >
                      Book Bachata
                    </CTAButton>
                    <CTAButton
                      variant="outline"
                      href={tier.salsaHref}
                      className="!w-full !block"
                    >
                      Book Salsa
                    </CTAButton>
                  </div>
                </div>
              ))}
            </div>

            <p
              className="font-tagline text-center mt-10"
              style={{
                fontSize: "16px",
                fontStyle: "italic",
                color: "var(--charcoal)",
                opacity: 0.78,
                maxWidth: "640px",
                margin: "40px auto 0",
              }}
            >
              Wedding first-dance choreography also available. Book a discovery call to discuss.
            </p>
          </div>
        </section>

        {/* SECTION 3.5 — EVENTS */}
        {upcomingEvents.length > 0 && (
          <section
            id="events"
            style={{
              backgroundColor: "var(--warm-white)",
              padding: "96px 24px",
              scrollMarginTop: "80px",
            }}
          >
            <div className="mx-auto" style={{ maxWidth: "1120px" }}>
              <div className="text-center mb-12 flex flex-col items-center">
                <SectionTag label="UPCOMING EVENTS" />
                <h2
                  className="font-display"
                  style={{
                    fontSize: "clamp(28px, 4vw, 40px)",
                    fontWeight: 600,
                    color: "var(--charcoal)",
                    letterSpacing: "-0.6px",
                    marginTop: "8px",
                    marginBottom: "12px",
                  }}
                >
                  Catch a workshop in person.
                </h2>
                <p
                  className="font-tagline"
                  style={{
                    fontSize: "18px",
                    fontStyle: "italic",
                    color: "var(--gold-dark)",
                    maxWidth: "560px",
                    lineHeight: 1.5,
                  }}
                >
                  Train with me live before booking a private.
                </p>
              </div>

              <div className="grid gap-6 md:gap-8 md:grid-cols-2">
                {upcomingEvents.map((event) => (
                  <article
                    key={event.date + event.title}
                    className="relative bg-white flex flex-col overflow-hidden"
                    style={{
                      borderRadius: "6px",
                      border: "1px solid rgba(173,80,56,0.12)",
                      boxShadow: "0 4px 22px rgba(173,80,56,0.06)",
                    }}
                  >
                    {event.flyer && (
                      <a
                        href={event.flyer.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block relative w-full"
                        style={{
                          aspectRatio: "3 / 4",
                          maxHeight: "560px",
                          backgroundColor: "var(--charcoal)",
                          overflow: "hidden",
                        }}
                        aria-label={`View full flyer: ${event.title}`}
                      >
                        <Image
                          src={event.flyer.src}
                          alt={event.flyer.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          style={{ objectFit: "contain" }}
                        />
                      </a>
                    )}

                    <div className="relative flex flex-col" style={{ padding: "32px 28px" }}>
                    <CornerAccent position="top-left" size={22} />
                    <CornerAccent position="bottom-right" size={22} />

                    <div
                      className="font-tech inline-block self-start mb-4"
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "2px",
                        color: "var(--ember)",
                        backgroundColor: "rgba(173,80,56,0.08)",
                        border: "1px solid rgba(173,80,56,0.18)",
                        borderRadius: "14px",
                        padding: "5px 12px",
                        textTransform: "uppercase",
                      }}
                    >
                      {event.dayLabel}
                    </div>

                    <h3
                      className="font-display"
                      style={{
                        fontSize: "22px",
                        fontWeight: 600,
                        color: "var(--charcoal)",
                        lineHeight: 1.25,
                        marginBottom: "12px",
                      }}
                    >
                      {event.title}
                    </h3>

                    <dl className="mb-4 space-y-2">
                      <div className="flex gap-3">
                        <dt
                          className="font-body"
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            letterSpacing: "1.5px",
                            textTransform: "uppercase",
                            color: "var(--gold-dark)",
                            minWidth: "60px",
                            paddingTop: "3px",
                          }}
                        >
                          Time
                        </dt>
                        <dd
                          className="font-body"
                          style={{
                            fontSize: "15px",
                            color: "var(--charcoal)",
                            lineHeight: 1.55,
                          }}
                        >
                          {event.time}
                        </dd>
                      </div>
                      <div className="flex gap-3">
                        <dt
                          className="font-body"
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            letterSpacing: "1.5px",
                            textTransform: "uppercase",
                            color: "var(--gold-dark)",
                            minWidth: "60px",
                            paddingTop: "3px",
                          }}
                        >
                          Venue
                        </dt>
                        <dd
                          className="font-body"
                          style={{
                            fontSize: "15px",
                            color: "var(--charcoal)",
                            lineHeight: 1.55,
                          }}
                        >
                          {event.venue}
                        </dd>
                      </div>
                    </dl>

                    <ul className="mb-4 space-y-1.5">
                      {event.topics.map((t) => (
                        <li
                          key={t}
                          className="font-body flex gap-2"
                          style={{
                            fontSize: "14px",
                            color: "var(--charcoal)",
                            lineHeight: 1.5,
                            opacity: 0.85,
                          }}
                        >
                          <span style={{ color: "var(--ember)", fontWeight: 700 }}>·</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>

                    <p
                      className="font-body mb-4"
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "var(--ember-deep)",
                        lineHeight: 1.5,
                      }}
                    >
                      {event.pricing}
                    </p>

                    {event.note && (
                      <p
                        className="font-tagline mb-4"
                        style={{
                          fontSize: "14px",
                          fontStyle: "italic",
                          color: "var(--charcoal)",
                          opacity: 0.7,
                          lineHeight: 1.5,
                        }}
                      >
                        {event.note}
                      </p>
                    )}

                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
                      {event.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="font-body inline-block transition-transform duration-200 hover:scale-[1.02]"
                          style={{
                            fontSize: "12px",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: "1.4px",
                            color: "#FFFFFF",
                            background: "linear-gradient(135deg, #AD5038, #C4A574)",
                            padding: "10px 18px",
                            borderRadius: "6px",
                            textDecoration: "none",
                          }}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 3.6 — OTHER SERVICES */}
        <section
          id="services"
          className="crosshatch-bg"
          style={{
            backgroundColor: "var(--cream)",
            padding: "96px 24px",
            scrollMarginTop: "80px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "960px" }}>
            <div className="text-center mb-12 flex flex-col items-center">
              <SectionTag label="MORE WAYS TO WORK TOGETHER" />
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(28px, 4vw, 40px)",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  letterSpacing: "-0.6px",
                  marginTop: "8px",
                  marginBottom: "12px",
                }}
              >
                Beyond private lessons.
              </h2>
              <p
                className="font-tagline"
                style={{
                  fontSize: "18px",
                  fontStyle: "italic",
                  color: "var(--gold-dark)",
                  maxWidth: "560px",
                  lineHeight: 1.5,
                }}
              >
                Group classes, performances, choreography, and event work.
              </p>
            </div>

            <div
              className="relative bg-white"
              style={{
                padding: "12px 8px",
                borderRadius: "6px",
                border: "1px solid rgba(173,80,56,0.12)",
                boxShadow: "0 4px 18px rgba(173,80,56,0.05)",
              }}
            >
              <CornerAccent position="top-left" size={22} />
              <CornerAccent position="bottom-right" size={22} />
              <ul className="divide-y" style={{ borderColor: "rgba(173,80,56,0.08)" }}>
                {otherServices.map((s) => (
                  <li
                    key={s.name}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2"
                    style={{
                      padding: "20px 20px",
                      borderBottom: "1px solid rgba(173,80,56,0.08)",
                    }}
                  >
                    <div className="flex-1">
                      <div
                        className="font-display"
                        style={{
                          fontSize: "17px",
                          fontWeight: 600,
                          color: "var(--charcoal)",
                          lineHeight: 1.3,
                        }}
                      >
                        {s.name}
                      </div>
                      {s.note && (
                        <div
                          className="font-body mt-0.5"
                          style={{
                            fontSize: "13px",
                            color: "var(--charcoal)",
                            opacity: 0.65,
                            lineHeight: 1.45,
                          }}
                        >
                          {s.note}
                        </div>
                      )}
                    </div>
                    <div
                      className="font-display whitespace-nowrap"
                      style={{
                        fontSize: "20px",
                        fontWeight: 700,
                        backgroundImage: "linear-gradient(135deg, #AD5038, #C4A574)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {s.rate}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2">
              <p
                className="font-tagline"
                style={{
                  fontSize: "14px",
                  fontStyle: "italic",
                  color: "var(--charcoal)",
                  opacity: 0.7,
                  lineHeight: 1.55,
                }}
              >
                Travel rate doesn&apos;t apply to local Philadelphia dance events, nightclub parties, or Latin dance congresses or festivals that book workshops or performance services.
              </p>
              <p
                className="font-tagline"
                style={{
                  fontSize: "14px",
                  fontStyle: "italic",
                  color: "var(--charcoal)",
                  opacity: 0.7,
                  lineHeight: 1.55,
                }}
              >
                Venue cost is determined by the location of the lesson or event.
              </p>
            </div>

            <div className="mt-10 text-center">
              <CTAButton
                variant="outline"
                href="mailto:watsonsaint@gmail.com?subject=Custom%20Dance%20Booking%20Inquiry"
              >
                Inquire About a Custom Booking
              </CTAButton>
            </div>
          </div>
        </section>

        {/* SECTION 4 — ABOUT THE COACH */}
        <section
          id="about"
          style={{
            backgroundColor: "var(--dark-bg)",
            padding: "96px 24px",
            scrollMarginTop: "80px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "1120px" }}>
            <div className="grid gap-10 md:gap-16 md:grid-cols-2 items-center">
              {/* Photo */}
              <div
                className="relative w-full"
                style={{
                  aspectRatio: "3 / 4",
                  maxHeight: "560px",
                  borderRadius: "4px",
                  overflow: "hidden",
                  order: 1,
                }}
              >
                <CornerAccent position="top-left" size={28} dark />
                <CornerAccent position="bottom-right" size={28} dark />
                <Image
                  src="/images/watson-blazer-portrait.jpg"
                  alt="Watson Saintsulne, dance instructor based in Philadelphia"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </div>

              {/* Bio */}
              <div className="order-2">
                <SectionTag label="ABOUT THE COACH" light />
                <h2
                  className="font-display"
                  style={{
                    fontSize: "clamp(28px, 4vw, 40px)",
                    fontWeight: 600,
                    color: "var(--parchment)",
                    letterSpacing: "-0.6px",
                    marginBottom: "6px",
                    marginTop: "8px",
                  }}
                >
                  Watson Saintsulne
                </h2>
                <p
                  className="font-tech"
                  style={{
                    fontSize: "11px",
                    letterSpacing: "2px",
                    color: "var(--ember-light)",
                    textTransform: "uppercase",
                    marginBottom: "20px",
                  }}
                >
                  Dance With Watson · Philadelphia
                </p>

                <p
                  className="font-reading"
                  style={{
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: 1.8,
                    color: "#B0B0B0",
                    marginBottom: "20px",
                  }}
                >
                  Watson Saintsulne teaches bachata and salsa to kids and couples who want to dance with confidence. Based in Philadelphia, he runs private 1-on-1 lessons online and in-person across the Philly area, plus wedding first-dance choreography for couples preparing for the moment everyone remembers.
                </p>
                <p
                  className="font-reading"
                  style={{
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: 1.8,
                    color: "#B0B0B0",
                    marginBottom: "28px",
                  }}
                >
                  His approach is technical, patient, and rooted in the conviction that good dance is good leadership: clarity, intention, presence. A Brooklyn-born Haitian American, he has been dancing for over 15 years and teaching Salsa Romantica On2 and Traditional Bachata since 2012.
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  <BiancaAvatar width={72} height={90} />
                  <p
                    className="font-tagline"
                    style={{
                      fontSize: "15px",
                      fontStyle: "italic",
                      color: "var(--gold-light)",
                      lineHeight: 1.4,
                    }}
                  >
                    Dance partner: Bianca Chapman (
                    <a
                      href="https://instagram.com/withlovebiancachapman"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "var(--gold-light)",
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                      }}
                    >
                      @withlovebiancachapman
                    </a>
                    )
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 — SOCIAL PROOF */}
        <section
          className="crosshatch-bg"
          style={{
            backgroundColor: "var(--warm-white)",
            padding: "96px 24px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "1120px" }}>
            <div className="text-center mb-12 flex flex-col items-center">
              <SectionTag label="WHAT STUDENTS SAY" />
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(26px, 3.6vw, 36px)",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  letterSpacing: "-0.5px",
                  marginTop: "8px",
                }}
              >
                Real students. Real progress.
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="relative bg-white"
                  style={{
                    padding: "32px 28px",
                    borderRadius: "6px",
                    border: "1px solid rgba(173,80,56,0.1)",
                    boxShadow: "0 4px 18px rgba(173,80,56,0.05)",
                  }}
                >
                  <CornerAccent position="top-left" size={20} />
                  <p
                    className="font-tagline mb-6"
                    style={{
                      fontSize: "17px",
                      fontStyle: "italic",
                      lineHeight: 1.55,
                      color: "var(--charcoal)",
                    }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div
                    className="flex items-center gap-3 pt-4"
                    style={{ borderTop: "1px solid rgba(173,80,56,0.12)" }}
                  >
                    <div
                      className="font-display"
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #AD5038, #C4A574)",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "14px",
                        fontWeight: 600,
                      }}
                    >
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div
                        className="font-body"
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "var(--charcoal)",
                        }}
                      >
                        {t.name}
                      </div>
                      <div
                        className="font-tech"
                        style={{
                          fontSize: "10px",
                          letterSpacing: "1.5px",
                          color: "var(--ember)",
                          textTransform: "uppercase",
                        }}
                      >
                        {t.note}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 — AI BRIDGE */}
        <section
          style={{
            backgroundColor: "var(--dark-bg)",
            padding: "72px 24px",
            borderTop: "1px solid var(--dark-border)",
          }}
        >
          <div
            className="mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            style={{ maxWidth: "960px" }}
          >
            <div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(22px, 3vw, 28px)",
                  fontWeight: 600,
                  color: "var(--parchment)",
                  letterSpacing: "-0.4px",
                  marginBottom: "8px",
                }}
              >
                Looking for AI work?
              </h2>
              <p
                className="font-body"
                style={{
                  fontSize: "16px",
                  color: "#B0B0B0",
                  lineHeight: 1.55,
                  maxWidth: "560px",
                }}
              >
                I also run Edenville Labs, an AI systems consultancy for $10M+ businesses. If that&apos;s why you&apos;re here, the door&apos;s that way.
              </p>
            </div>
            <CTAButton variant="outlineLight" href="/edenville">
              See My AI Work
            </CTAButton>
          </div>
        </section>

        {/* SECTION 7 — FINAL CTA */}
        <section
          className="crosshatch-bg"
          style={{
            backgroundColor: "var(--cream)",
            padding: "96px 24px",
          }}
        >
          <div
            className="relative mx-auto text-center"
            style={{ maxWidth: "720px" }}
          >
            <CornerAccent position="top-left" size={28} />
            <CornerAccent position="top-right" size={28} />
            <CornerAccent position="bottom-left" size={28} />
            <CornerAccent position="bottom-right" size={28} />
            <div style={{ padding: "56px 32px" }}>
              <h2
                className="font-display mb-4"
                style={{
                  fontSize: "clamp(26px, 4vw, 36px)",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  letterSpacing: "-0.6px",
                }}
              >
                Ready to dance with confidence?
              </h2>
              <p
                className="font-tagline mb-8"
                style={{
                  fontSize: "18px",
                  fontStyle: "italic",
                  color: "var(--gold-dark)",
                }}
              >
                Pick your style. Pick your pace. Let&apos;s go.
              </p>
              <CTAButton variant="gradient" href="#style">
                Book Your Lesson Today
              </CTAButton>

              <div
                className="mt-10 pt-8"
                style={{ borderTop: "1px solid rgba(173,80,56,0.15)" }}
              >
                <p
                  className="font-body mb-4"
                  style={{
                    fontSize: "14px",
                    color: "var(--charcoal)",
                    opacity: 0.7,
                  }}
                >
                  Not sure yet? No pressure.
                </p>
                <a
                  href={CAL_URL}
                  className="font-body"
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "1.4px",
                    color: "var(--ember)",
                    textDecoration: "none",
                    borderBottom: "1.5px solid var(--ember)",
                    paddingBottom: "2px",
                  }}
                >
                  Book a free 15-min discovery call →
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
