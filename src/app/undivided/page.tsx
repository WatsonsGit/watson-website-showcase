import type { Metadata } from "next";
import { Nav, Footer } from "@/components/layout";
import {
  CornerAccent,
  GradientBar,
  SectionTag,
  CTAButton,
} from "@/components/ui";
import UndividedSubscribeForm from "@/components/sections/UndividedSubscribeForm";

export const metadata: Metadata = {
  title: "Undivided — 2 Minutes of True Value on Tuesdays",
  description:
    "One idea. One real example. One thing you can act on this week. Under 500 words. Every Tuesday.",
  openGraph: {
    title: "Undivided — 2 Minutes of True Value on Tuesdays",
    description:
      "One idea. One real example. One thing you can act on this week. Under 500 words. Every Tuesday.",
  },
};

const cards = [
  {
    title: "Thought",
    description:
      "Framework or insight from the week. AI, systems, identity, business. Idea-driven. Philosophy applied.",
  },
  {
    title: "Testimony",
    description:
      "Real story from building. What worked. What failed. What changed. Proof before theory.",
  },
  {
    title: "Takeaway",
    description:
      "One action you can take this week. Specific. Tested. Applicable. No fluff.",
  },
];

export default function UndividedPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero Section */}
        <section
          id="newsletter-top"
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
            className="mx-auto grid items-center lg:grid-cols-2"
            style={{ maxWidth: "1120px", gap: "56px" }}
          >
            {/* Left column - subscribe box */}
            <div className="relative">
            {/* Corner Accents */}
            <CornerAccent position="top-left" size={32} />
            <CornerAccent position="top-right" size={32} />
            <CornerAccent position="bottom-left" size={32} />
            <CornerAccent position="bottom-right" size={32} />

            {/* Inner content */}
            <div
              className="text-center"
              style={{ padding: "56px 48px" }}
            >
              {/* Title */}
              <h1
                className="font-display"
                style={{
                  fontSize: "48px",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  letterSpacing: "-1px",
                  marginBottom: "12px",
                }}
              >
                Undivided
                <span style={{ color: "var(--ember)" }}>.</span>
              </h1>

              {/* Tagline */}
              <p
                className="font-tagline"
                style={{
                  fontSize: "17px",
                  fontStyle: "italic",
                  color: "var(--gold-dark)",
                  marginBottom: "20px",
                }}
              >
                2 minutes of true value on Tuesdays
              </p>

              {/* Gradient Bar */}
              <div className="flex justify-center" style={{ marginBottom: "28px" }}>
                <GradientBar width="64px" height={2} />
              </div>

              {/* Description */}
              <p
                className="font-reading mx-auto"
                style={{
                  fontSize: "16px",
                  color: "#666",
                  lineHeight: 1.8,
                  maxWidth: "440px",
                  marginBottom: "32px",
                }}
              >
                One idea. One real example. One thing you can do this week to stop
                living divided and start living defined. Every Tuesday, under 500
                words.
              </p>

              {/* Subscribe Form (client component) */}
              <UndividedSubscribeForm />

              {/* Social Proof */}
              <div
                style={{
                  marginTop: "32px",
                  paddingTop: "24px",
                  borderTop: "1px solid var(--parchment)",
                }}
              >
                <p
                  className="font-body"
                  style={{
                    fontSize: "11px",
                    color: "#aaa",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginBottom: "12px",
                  }}
                >
                  From Watson Saintsulne
                </p>
                <div
                  className="flex items-center justify-center"
                  style={{ gap: "12px" }}
                >
                  {/* Avatar circle */}
                  <div
                    className="flex items-center justify-center rounded-full shrink-0"
                    style={{
                      width: "44px",
                      height: "44px",
                      backgroundColor: "var(--parchment)",
                      border: "2px solid var(--ember)",
                    }}
                  >
                    <span
                      className="font-display"
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "var(--charcoal)",
                      }}
                    >
                      WS
                    </span>
                  </div>
                  {/* Text */}
                  <div className="text-left">
                    <p
                      className="font-display"
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "var(--charcoal)",
                      }}
                    >
                      Watson Saintsulne
                    </p>
                    <p
                      className="font-tagline"
                      style={{
                        fontSize: "12px",
                        fontStyle: "italic",
                        color: "var(--gold-dark)",
                      }}
                    >
                      Division Dilutes. Clarity Compounds.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            </div>

            {/* Right column - editorial value panel (desktop) */}
            <div className="hidden lg:block">
              <p
                className="font-display"
                style={{
                  fontSize: "30px",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  lineHeight: 1.25,
                  letterSpacing: "-0.5px",
                  marginBottom: "28px",
                }}
              >
                Most newsletters add to your pile.
                <span style={{ color: "var(--ember)" }}> Undivided clears it.</span>
              </p>
              <div className="flex flex-col" style={{ gap: "18px" }}>
                {[
                  "One idea, one real example, one thing to do this week.",
                  "Under 500 words. Two minutes, start to finish.",
                  "Every Tuesday morning. No fluff. No spam, ever.",
                ].map((line) => (
                  <div key={line} className="flex" style={{ gap: "14px", alignItems: "flex-start" }}>
                    <span
                      aria-hidden="true"
                      style={{
                        marginTop: "9px",
                        width: "16px",
                        height: "2px",
                        flex: "none",
                        borderRadius: "1px",
                        background: "linear-gradient(135deg, #AD5038, #C4A574)",
                      }}
                    />
                    <p className="font-reading" style={{ fontSize: "16px", color: "#555", lineHeight: 1.6 }}>
                      {line}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What You'll Get Section */}
        <section
          style={{
            marginTop: "80px",
            padding: "0 24px",
            maxWidth: "960px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <div className="text-center">
            <div className="flex justify-center">
              <SectionTag label="Format" />
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "32px",
                fontWeight: 600,
                color: "var(--charcoal)",
                marginBottom: "48px",
              }}
            >
              What You&rsquo;ll Get
            </h2>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3"
            style={{ gap: "32px" }}
          >
            {cards.map((card) => (
              <div
                key={card.title}
                style={{
                  backgroundColor: "var(--parchment)",
                  border: "1px solid rgba(196, 165, 116, 0.3)",
                  borderRadius: "12px",
                  padding: "24px",
                }}
              >
                <h3
                  className="font-display"
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "var(--charcoal)",
                    marginBottom: "12px",
                  }}
                >
                  {card.title}
                </h3>
                <p
                  className="font-body"
                  style={{
                    fontSize: "13px",
                    color: "#666",
                    lineHeight: 1.7,
                  }}
                >
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <div
          className="text-center"
          style={{
            marginTop: "80px",
            marginBottom: "80px",
          }}
        >
          <p
            className="font-body"
            style={{
              fontSize: "14px",
              color: "var(--charcoal)",
              marginBottom: "16px",
            }}
          >
            Ready to join?
          </p>
          <CTAButton variant="gradient" href="#newsletter-top">
            Subscribe Now
          </CTAButton>
        </div>
      </main>
      <Footer />
    </>
  );
}
