import type { Metadata } from "next";
import Image from "next/image";
import { Nav, Footer } from "@/components/layout";
import {
  SectionTag,
  CrosshatchBg,
  QuoteBlock,
  CTAButton,
  GradientBar,
  CornerAccent,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "About Watson Saintsulne — The Story Behind Life Performance Mastery",
  description:
    "From fired and broken to faith-fueled and fully expressed. The story of Watson Saintsulne.",
};

const timelineEntries = [
  {
    year: "2020",
    title: "Banking Career Ends",
    description:
      "Fired during the pandemic. The door closed. A bigger one opened.",
  },
  {
    year: "2021",
    title: "Spiritual Rededication",
    description:
      "Robbed at gunpoint. Survived. Rededicated everything to Christ.",
  },
  {
    year: "2022",
    title: "Real Estate Launch",
    description:
      "Founded The Covenant Real Estate Investment Group. First wholesale deal closed.",
  },
  {
    year: "2023",
    title: "AI Systems Discovery",
    description:
      "Built first AI automation. Realized this was the leverage point.",
  },
  {
    year: "2024",
    title: "Edenville Labs Founded",
    description:
      "Launched the AI systems company. Started building for other founders.",
  },
  {
    year: "2025",
    title: "Life Performance Mastery",
    description:
      "Unified the mission. Division Dilutes. Clarity Compounds.",
  },
];

const bioCards = [
  {
    label: "50-WORD BIO",
    text: "Watson Saintsulne is a multi-gifted entrepreneur, AI systems builder, and founder of Edenville Labs LLC. Through Life Performance Mastery, he helps solo founders stop living divided and start living defined. He builds AI, wholesales real estate, dances salsa professionally, and does it all as one integrated mission.",
  },
  {
    label: "100-WORD BIO",
    text: "Watson Saintsulne is a multi-gifted entrepreneur based in Philadelphia. He is the founder of Edenville Labs LLC, where he builds AI operating systems for solopreneurs. He runs The Covenant Real Estate Investment Group as a six-figure wholesaler. He has over a decade of experience as a professional salsa and bachata dancer, competing and performing internationally. After being fired from banking in 2020 and surviving a robbery at gunpoint in 2021, Watson rededicated his life to Christ and built a path of purpose, service, and excellence. His brand operates under Life Performance Mastery.",
  },
  {
    label: "250-WORD BIO",
    text: `Watson Saintsulne is a multi-gifted entrepreneur, AI systems builder, real estate operator, and professional dancer based in Philadelphia. He is the founder of Edenville Labs LLC, where he designs autonomous AI agent teams and operating systems that help solo founders run like agencies without splitting themselves in half.

Watson runs The Covenant Real Estate Investment Group, a faith-driven wholesaling operation serving the Philadelphia market. With over a decade in salsa and bachata, he has competed nationally, performed internationally, and taught in the Philadelphia dance community.

His journey took a defining turn in November 2020 when he was fired from his banking career during the pandemic. Thirteen months later, he was robbed at gunpoint — an encounter that forced him to confront what he would leave behind. He rededicated his life to Christ and committed to a path of purpose, service, and excellence.

Today, Watson operates under the Life Performance Mastery umbrella, built on his proprietary D5 Method: Decide, Design, Delegate, Do, Demonstrate. His central conviction — Division Dilutes. Clarity Compounds — challenges the pressure to reduce a whole human to a single title.

He publishes the Undivided newsletter every Tuesday and shares systems, stories, and strategies on YouTube and social media.`,
  },
];

const galleryPhotos = [
  { src: "/images/watson-bianca-couple.jpg", label: "Partner" },
  { src: "/images/watson-solo-teaching.jpg", label: "Teaching" },
  { src: "/images/watson-bianca-stage.jpg", label: "Performance" },
  { src: "/images/watson-bridge-polo.jpg", label: "Off-Stage" },
];

export default function AboutPage() {
  return (
    <>
      <Nav />

      {/* ─── Section 1: Hero ─── */}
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
            <SectionTag label="Full Story" light />
            <h1
              className="font-display"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                fontWeight: 700,
                color: "var(--charcoal)",
                lineHeight: 1.15,
                marginBottom: "16px",
              }}
            >
              About Watson
            </h1>
            <p
              className="font-accent"
              style={{
                fontSize: "24px",
                fontStyle: "italic",
                color: "var(--gold)",
                margin: 0,
              }}
            >
              The person behind the systems.
            </p>
          </div>
        </section>
      </CrosshatchBg>

      {/* ─── Hero Photo ─── */}
      <section
        style={{
          backgroundColor: "var(--cream)",
          padding: "16px 24px 56px",
        }}
      >
        <div
          className="relative w-full"
          style={{
            maxWidth: "560px",
            margin: "0 auto",
            aspectRatio: "3 / 4",
            borderRadius: "8px",
            overflow: "hidden",
            border: "1px solid rgba(196,165,116,0.25)",
          }}
        >
          <CornerAccent position="top-left" size={28} />
          <CornerAccent position="bottom-right" size={28} />
          <Image
            src="/images/watson-bridge-polo.jpg"
            alt="Watson Saintsulne"
            fill
            sizes="(max-width: 560px) 100vw, 560px"
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
      </section>

      {/* ─── Section 2: Extended Story ─── */}
      <CrosshatchBg>
        <section
          style={{
            backgroundColor: "var(--cream)",
            padding: "0 24px 80px",
          }}
        >
          <div
            className="font-reading"
            style={{
              maxWidth: "700px",
              margin: "0 auto",
              fontSize: "17px",
              color: "var(--charcoal)",
              lineHeight: 1.9,
            }}
          >
            <p style={{ marginBottom: "28px" }}>
              In November 2020, I was fired from my banking job during the
              pandemic. Instead of feeling crushed, I felt free. I promised
              myself I would never go back to a 9-to-5 again. That wasn't
              rebellion. That was conviction.
            </p>
            <p style={{ marginBottom: "28px" }}>
              Thirteen months later, I was robbed at gunpoint. One man said
              &ldquo;Let&rsquo;s shoot him.&rdquo; The other said &ldquo;Nah,
              just take his stuff.&rdquo; My car was found days later riddled
              with thirteen bullets.
            </p>
            <p style={{ marginBottom: "28px" }}>
              That moment forced me to face the brutal math: if they had killed
              me, I would have left nothing behind. No book. No legacy. No body
              of work. I rededicated my life to Christ and committed to a path
              of purpose, service, and excellence.
            </p>
            <p style={{ marginBottom: "28px" }}>
              Today I build AI systems that help solopreneurs run like agencies.
              I wholesale real estate through The Covenant Real Estate
              Investment Group. I dance salsa and bachata professionally. I do
              all of it as one person, with one mission.
            </p>
            <p style={{ margin: 0 }}>
              The world tells multi-gifted people to pick one thing. I built a
              system instead. That system is Life Performance Mastery.
            </p>
          </div>
        </section>
      </CrosshatchBg>

      {/* ─── Reflective Photo Break ─── */}
      <section
        style={{
          backgroundColor: "var(--cream)",
          padding: "0 24px 80px",
        }}
      >
        <div
          className="relative w-full"
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            aspectRatio: "4 / 5",
            borderRadius: "8px",
            overflow: "hidden",
            border: "1px solid rgba(196,165,116,0.25)",
          }}
        >
          <CornerAccent position="top-left" size={24} />
          <CornerAccent position="bottom-right" size={24} />
          <Image
            src="/images/watson-blazer-portrait.jpg"
            alt="Watson Saintsulne"
            fill
            sizes="(max-width: 700px) 100vw, 700px"
            style={{ objectFit: "cover", objectPosition: "center top" }}
          />
        </div>
      </section>

      {/* ─── Section 3: Timeline ─── */}
      <section
        style={{
          backgroundColor: "var(--warm-white)",
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <SectionTag label="Milestones" light />
          <h2
            className="font-display"
            style={{
              fontSize: "32px",
              fontWeight: 600,
              color: "var(--charcoal)",
              marginBottom: "48px",
            }}
          >
            The Journey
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
              {timelineEntries.map((entry) => (
                <div
                  key={entry.year}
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
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "var(--gold)",
                        display: "block",
                        marginBottom: "4px",
                      }}
                    >
                      {entry.year}
                    </span>
                    <span
                      className="font-display"
                      style={{
                        fontSize: "18px",
                        fontWeight: 600,
                        color: "var(--charcoal)",
                        display: "block",
                        marginBottom: "4px",
                      }}
                    >
                      {entry.title}
                    </span>
                    <p
                      className="font-body"
                      style={{
                        fontSize: "13px",
                        color: "#666",
                        margin: 0,
                        maxWidth: "500px",
                        lineHeight: 1.6,
                      }}
                    >
                      {entry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 4: Faith Journey ─── */}
      <CrosshatchBg>
        <section
          style={{
            backgroundColor: "var(--cream)",
            padding: "80px 24px",
          }}
        >
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <SectionTag label="Conviction" light />
            <h2
              className="font-display"
              style={{
                fontSize: "32px",
                fontWeight: 600,
                color: "var(--charcoal)",
                marginBottom: "32px",
              }}
            >
              Faith as Foundation
            </h2>

            <QuoteBlock
              text="Teach me, O Lord, to follow your decrees; then I will keep them to the end. Give me understanding, and I will keep your law and obey it with all my heart. Direct me in the path of your commands, for there I find delight."
              attribution="Psalm 119:33-35 (NIV)"
              className="mb-10"
            />

            <div
              className="font-reading"
              style={{
                fontSize: "15px",
                color: "var(--charcoal)",
                maxWidth: "650px",
                lineHeight: 1.85,
              }}
            >
              <p style={{ marginBottom: "24px" }}>
                Faith is not a compartment. It is the foundation. Every decision
                I make filters through stewardship. Every system I build serves
                a calling. The discipline to show up daily, the integrity to
                deliver what I promise, the grace to start again when I fall
                short. These are not business principles borrowed from religion.
                They are life principles that business happens to reward.
              </p>
              <p style={{ margin: 0 }}>
                I don&rsquo;t separate the sacred from the strategic. They are
                the same work.
              </p>
            </div>
          </div>
        </section>
      </CrosshatchBg>

      {/* ─── Section 5: Photo Gallery Placeholder ─── */}
      <section
        style={{
          backgroundColor: "var(--warm-white)",
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <SectionTag label="Life" light />
          <h2
            className="font-display"
            style={{
              fontSize: "32px",
              fontWeight: 600,
              color: "var(--charcoal)",
              marginBottom: "32px",
            }}
          >
            In Action
          </h2>

          <div
            className="grid grid-cols-2 md:grid-cols-4"
            style={{ gap: "16px" }}
          >
            {galleryPhotos.map((photo) => (
              <div key={photo.src}>
                <div
                  className="relative"
                  style={{
                    aspectRatio: "1",
                    backgroundColor: "var(--parchment)",
                    borderRadius: "8px",
                    border: "1px solid rgba(196, 165, 116, 0.3)",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <p
                  className="font-body"
                  style={{
                    fontSize: "11px",
                    color: "#888",
                    textAlign: "center",
                    marginTop: "8px",
                    margin: "8px 0 0",
                  }}
                >
                  {photo.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 6: Press Kit ─── */}
      <CrosshatchBg>
        <section
          style={{
            backgroundColor: "var(--cream)",
            padding: "80px 24px",
          }}
        >
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <SectionTag label="Media" light />
            <h2
              className="font-display"
              style={{
                fontSize: "32px",
                fontWeight: 600,
                color: "var(--charcoal)",
                marginBottom: "32px",
              }}
            >
              Press Kit
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              {bioCards.map((card) => (
                <div
                  key={card.label}
                  style={{
                    backgroundColor: "var(--parchment)",
                    border: "1px solid rgba(196, 165, 116, 0.3)",
                    borderRadius: "12px",
                    padding: "24px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "16px",
                    }}
                  >
                    <span
                      className="font-body"
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "1.5px",
                        color: "var(--ember)",
                      }}
                    >
                      {card.label}
                    </span>
                    <span
                      className="font-body"
                      style={{
                        fontSize: "10px",
                        color: "#999",
                        cursor: "pointer",
                      }}
                    >
                      Copy
                    </span>
                  </div>
                  <p
                    className="font-body"
                    style={{
                      fontSize: "14px",
                      color: "#555",
                      lineHeight: 1.7,
                      margin: 0,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </CrosshatchBg>

      {/* ─── Section 7: CTA ─── */}
      <section style={{ padding: "0 24px 80px" }}>
        <div
          style={{
            backgroundColor: "var(--dark-bg)",
            padding: "80px 24px",
            borderRadius: "16px",
            maxWidth: "800px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h2
            className="font-display"
            style={{
              fontSize: "36px",
              fontWeight: 700,
              color: "var(--parchment)",
              marginBottom: "16px",
            }}
          >
            Let&rsquo;s Work Together
          </h2>
          <p
            className="font-body"
            style={{
              fontSize: "14px",
              color: "#999",
              marginBottom: "32px",
              maxWidth: "480px",
              margin: "0 auto 32px",
              lineHeight: 1.6,
            }}
          >
            Whether you&rsquo;re building an AI system, scaling a business, or
            just exploring what&rsquo;s possible.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <CTAButton variant="gradient" href="/edenville#book">
              Schedule a Call
            </CTAButton>
            <CTAButton variant="outlineLight" href="/edenville">
              Explore Edenville Labs
            </CTAButton>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
