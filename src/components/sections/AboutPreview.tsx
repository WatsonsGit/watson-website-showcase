import Image from "next/image";
import {
  SectionTag,
  CornerAccent,
  QuoteBlock,
  StatCard,
  CrosshatchBg,
} from "@/components/ui";

const stats = [
  { value: "6-Figure", label: "Real Estate Operator" },
  { value: "10+", label: "Years Professional Dance" },
  { value: "D5", label: "Signature Method" },
  { value: "AI-First", label: "Operating System" },
];

export default function AboutPreview() {
  return (
    <section
      id="about"
      style={{
        backgroundColor: "var(--cream)",
        padding: "100px 24px",
        position: "relative",
      }}
    >
      <CrosshatchBg>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          {/* Two-column grid */}
          <div
            className="grid items-center gap-16"
            style={{
              gridTemplateColumns: "1fr 1fr",
            }}
          >
            {/* LEFT — Photo placeholder */}
            <div className="relative">
              <div
                className="relative w-full overflow-hidden"
                style={{
                  aspectRatio: "3/4",
                  backgroundColor: "var(--parchment)",
                  borderRadius: 12,
                  border: "1px solid var(--parchment)",
                }}
              >
                <CornerAccent position="top-left" size={28} />
                <CornerAccent position="bottom-right" size={28} />

                <Image
                  src="/images/watson-blazer-portrait.jpg"
                  alt="Watson Saintsulne portrait"
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  style={{ objectFit: "cover" }}
                  priority={false}
                />

                {/* Gradient overlay at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 text-center"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(42,42,42,0.9) 0%, transparent 100%)",
                    padding: "40px 24px 24px",
                  }}
                >
                  <div
                    className="font-display"
                    style={{
                      fontWeight: 600,
                      fontSize: 18,
                      color: "var(--parchment)",
                      marginBottom: 4,
                    }}
                  >
                    Watson Saintsulne
                  </div>
                  <div
                    className="font-tech"
                    style={{
                      fontSize: 9,
                      color: "var(--ember-light)",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                    }}
                  >
                    Philadelphia, PA
                  </div>
                </div>
              </div>

              {/* Left accent bar */}
              <div
                className="absolute"
                style={{
                  top: 24,
                  left: -6,
                  width: 4,
                  height: 80,
                  background: "linear-gradient(135deg, #AD5038, #C4A574)",
                  borderRadius: 2,
                }}
                aria-hidden="true"
              />
            </div>

            {/* RIGHT — Story */}
            <div>
              <SectionTag label="The Story" />

              <h2
                className="font-display"
                style={{
                  fontWeight: 600,
                  fontSize: 36,
                  color: "var(--charcoal)",
                  lineHeight: 1.25,
                  margin: "0 0 24px 0",
                }}
              >
                From Fired and Broken
                <br />
                to Faith-Fueled
                <br />
                and Fully Expressed
              </h2>

              <p
                className="font-reading"
                style={{
                  fontSize: 16,
                  color: "#666",
                  lineHeight: 1.85,
                  margin: "0 0 16px 0",
                }}
              >
                In November 2020, I was fired from my banking job during the
                pandemic. Instead of feeling crushed, I felt free. I promised I
                would never go back to a 9-to-5 again.
              </p>
              <p
                className="font-reading"
                style={{
                  fontSize: 16,
                  color: "#666",
                  lineHeight: 1.85,
                  margin: "0 0 16px 0",
                }}
              >
                Thirteen months later, I was robbed at gunpoint. One man said
                &ldquo;Let&rsquo;s shoot him.&rdquo; The other said
                &ldquo;Nah, just take his stuff.&rdquo; My car was found days
                later riddled with thirteen bullets.
              </p>
              <p
                className="font-reading"
                style={{
                  fontSize: 16,
                  color: "#666",
                  lineHeight: 1.85,
                  margin: "0 0 24px 0",
                }}
              >
                That moment forced me to face the brutal math: if they had
                killed me, I would have left nothing behind. No book. No legacy.
                No body of work. I rededicated my life to Christ and committed
                to a path of purpose, service, and excellence.
              </p>

              <QuoteBlock text={"\u201CIf you can change your mind, you can change your life.\u201D"} />
            </div>
          </div>

          {/* Stats row */}
          <div
            className="grid gap-8"
            style={{
              gridTemplateColumns: "repeat(4, 1fr)",
              marginTop: 64,
              paddingTop: 48,
              borderTop: "1px solid var(--parchment)",
            }}
          >
            {stats.map((s) => (
              <StatCard key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </div>
      </CrosshatchBg>

      {/* Mobile responsive overrides */}
      <style>{`
        @media (max-width: 768px) {
          #about .grid {
            grid-template-columns: 1fr !important;
          }
          #about .grid:last-child {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
