import type { Metadata } from "next";
import { Nav, Footer } from "@/components/layout";
import { SectionTag, CrosshatchBg, CTAButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Speaking & Consulting — Watson Saintsulne",
  description:
    "Book Watson Saintsulne for speaking on AI for solo founders, the D5 Method, identity integration, and building in public.",
};

const topics = [
  {
    title: "AI for Solo Founders",
    description:
      "Building AI-first operating systems. Automation as leverage. One person doing 10-person work.",
    duration: "45\u201360 min",
  },
  {
    title: "The D5 Method",
    description:
      "Five decisions for integrated leadership. From chaos to clarity. Framework + proof + application.",
    duration: "30\u201345 min",
  },
  {
    title: "Identity Incarceration",
    description:
      "Why \u2018pick one thing\u2019 advice kills multi-gifted founders. Division dilutes. Clarity compounds.",
    duration: "45\u201360 min",
  },
  {
    title: "Building in Public",
    description:
      "Transparency as strategy. How to document your journey, build authority, and scale with authenticity.",
    duration: "45\u201360 min",
  },
];

const pastEvents = [
  {
    date: "March 2026",
    title: "AI Founders Summit",
    details:
      "Keynote: Building AI-first operating systems for solo founders. 200+ attendees.",
  },
  {
    date: "January 2026",
    title: "The Operator\u2019s Podcast",
    details:
      "Guest episode: Division Dilutes \u2014 why multi-gifted founders need systems, not focus.",
  },
  {
    date: "November 2025",
    title: "Philadelphia Entrepreneur Meetup",
    details:
      "Workshop: The D5 Method live walkthrough. 50 attendees.",
  },
];

const testimonials = [
  {
    quote:
      "Watson\u2019s talk on AI systems was the most practical session at our summit. Every attendee left with something they could implement that week.",
    attribution: "\u2014 Event Organizer, AI Founders Summit",
  },
  {
    quote:
      "He doesn\u2019t just speak about frameworks. He shows receipts. Real systems. Real results. That\u2019s rare.",
    attribution: "\u2014 Podcast Host, The Operator\u2019s Podcast",
  },
  {
    quote:
      "The D5 Method workshop changed how I think about running my business. Watson made it feel possible to do more with less.",
    attribution:
      "\u2014 Attendee, Philadelphia Entrepreneur Meetup",
  },
];

export default function SpeakingPage() {
  return (
    <>
      <Nav />

      {/* ─── Hero ─── */}
      <CrosshatchBg>
        <section
          style={{
            backgroundColor: "var(--cream)",
            paddingTop: "120px",
            paddingBottom: "40px",
            paddingLeft: "24px",
            paddingRight: "24px",
          }}
        >
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <h1
              className="font-display"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 3rem)",
                fontWeight: 700,
                color: "var(--charcoal)",
                lineHeight: 1.15,
                marginBottom: "16px",
              }}
            >
              Speaking
            </h1>
            <p
              className="font-accent"
              style={{
                fontSize: "20px",
                fontStyle: "italic",
                color: "var(--gold)",
                marginBottom: "12px",
              }}
            >
              Let&rsquo;s talk integration, AI, and the multi-gifted founder.
            </p>
            <p
              className="font-body"
              style={{
                fontSize: "14px",
                color: "#666",
                margin: 0,
              }}
            >
              Available for conferences, podcasts, workshops, and custom events.
            </p>
          </div>
        </section>
      </CrosshatchBg>

      {/* ─── Topics Section ─── */}
      <CrosshatchBg>
        <section
          style={{
            backgroundColor: "var(--cream)",
            padding: "0 24px",
          }}
        >
          <div style={{ maxWidth: "700px", margin: "0 auto", paddingTop: "80px" }}>
            <SectionTag label="Topics" light />
            <h2
              className="font-display"
              style={{
                fontSize: "32px",
                fontWeight: 600,
                color: "var(--charcoal)",
                marginBottom: "32px",
              }}
            >
              Speaking Topics
            </h2>

            <div
              className="grid grid-cols-1 md:grid-cols-2"
              style={{ gap: "24px" }}
            >
              {topics.map((topic) => (
                <div
                  key={topic.title}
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
                      marginBottom: "10px",
                    }}
                  >
                    {topic.title}
                  </h3>
                  <p
                    className="font-body"
                    style={{
                      fontSize: "13px",
                      color: "#666",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {topic.description}
                  </p>
                  <p
                    className="font-mono"
                    style={{
                      fontSize: "10px",
                      color: "#999",
                      marginTop: "12px",
                      marginBottom: 0,
                    }}
                  >
                    {topic.duration}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </CrosshatchBg>

      {/* ─── Past Events ─── */}
      <section
        style={{
          backgroundColor: "var(--warm-white)",
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <SectionTag label="Track Record" light />
          <h2
            className="font-display"
            style={{
              fontSize: "32px",
              fontWeight: 600,
              color: "var(--charcoal)",
              marginBottom: "48px",
            }}
          >
            Recent Speaking
          </h2>

          <div style={{ position: "relative" }}>
            {/* Vertical line */}
            <div
              style={{
                position: "absolute",
                left: "5px",
                top: "8px",
                bottom: "8px",
                width: "1px",
                backgroundColor: "#ddd",
              }}
              aria-hidden="true"
            />

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "36px",
              }}
            >
              {pastEvents.map((event) => (
                <div
                  key={event.title}
                  style={{
                    display: "flex",
                    gap: "24px",
                    alignItems: "flex-start",
                  }}
                >
                  {/* Dot */}
                  <div
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: "var(--ember)",
                      flexShrink: 0,
                      marginTop: "4px",
                    }}
                    aria-hidden="true"
                  />

                  <div>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: "10px",
                        fontWeight: 600,
                        color: "var(--gold)",
                        display: "block",
                        marginBottom: "4px",
                      }}
                    >
                      {event.date}
                    </span>
                    <span
                      className="font-display"
                      style={{
                        fontSize: "16px",
                        fontWeight: 500,
                        color: "var(--charcoal)",
                        display: "block",
                        marginBottom: "4px",
                      }}
                    >
                      {event.title}
                    </span>
                    <p
                      className="font-body"
                      style={{
                        fontSize: "13px",
                        color: "#999",
                        margin: 0,
                        maxWidth: "500px",
                        lineHeight: 1.6,
                      }}
                    >
                      {event.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Booking Section ─── */}
      <CrosshatchBg>
        <section
          style={{
            backgroundColor: "var(--cream)",
            padding: "80px 24px",
          }}
        >
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <SectionTag label="Inquiry" light />
            <h2
              className="font-display"
              style={{
                fontSize: "32px",
                fontWeight: 600,
                color: "var(--charcoal)",
                marginBottom: "16px",
              }}
            >
              Ready to invite me?
            </h2>
            <p
              className="font-body"
              style={{
                fontSize: "14px",
                color: "#666",
                marginBottom: "32px",
                lineHeight: 1.6,
              }}
            >
              For inquiries, partnerships, and custom event discussions, let&rsquo;s talk.
            </p>

            <div
              style={{
                backgroundColor: "var(--parchment)",
                borderRadius: "12px",
                padding: "48px 24px",
                textAlign: "center",
              }}
            >
              <p
                className="font-body"
                style={{
                  fontSize: "14px",
                  color: "#555",
                  marginBottom: "24px",
                  lineHeight: 1.6,
                }}
              >
                Send a note with the date, format, audience, and what would
                make the talk land for them. I reply within two business days.
              </p>
              <CTAButton
                variant="outline"
                href="mailto:watson@edenvillelabs.com?subject=Speaking%20Inquiry"
              >
                Email watson@edenvillelabs.com
              </CTAButton>
            </div>
          </div>
        </section>
      </CrosshatchBg>

      {/* ─── Testimonials ─── */}
      <section
        style={{
          backgroundColor: "var(--warm-white)",
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <SectionTag label="Feedback" light />
          <h2
            className="font-display"
            style={{
              fontSize: "32px",
              fontWeight: 600,
              color: "var(--charcoal)",
              marginBottom: "32px",
            }}
          >
            What event organizers say
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              marginBottom: "0",
            }}
          >
            {testimonials.map((t) => (
              <div
                key={t.attribution}
                style={{
                  backgroundColor: "var(--parchment)",
                  borderRadius: "12px",
                  padding: "24px",
                }}
              >
                <p
                  className="font-reading"
                  style={{
                    fontSize: "15px",
                    fontStyle: "italic",
                    color: "#555",
                    lineHeight: 1.7,
                    margin: 0,
                    marginBottom: "12px",
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p
                  className="font-body"
                  style={{
                    fontSize: "12px",
                    color: "#999",
                    margin: 0,
                  }}
                >
                  {t.attribution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
