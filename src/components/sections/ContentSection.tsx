import { SectionTag, CTAButton, CrosshatchBg } from "@/components/ui";

const videos = [
  {
    title:
      "Everyone Told Me to Pick One Thing. I Built a System Instead.",
    cat: "D5 Method",
    catColor: "#AD5038",
    ep: "EP 001",
  },
  {
    title: "How to Build an AI Follow-Up Agent in 2026",
    cat: "AI & Systems",
    catColor: "#4A5D6B",
    ep: "EP 002",
  },
  {
    title: "The Morning That Changed My Standard Forever",
    cat: "Faith & Growth",
    catColor: "#5C7A6B",
    ep: "EP 003",
  },
];

export default function ContentSection() {
  return (
    <section
      id="content"
      style={{
        backgroundColor: "var(--cream)",
        padding: "100px 24px",
      }}
    >
      <CrosshatchBg>
        <div className="mx-auto" style={{ maxWidth: 960 }}>
          {/* Header */}
          <div className="mb-14 text-center">
            <div className="flex justify-center">
              <SectionTag label="Latest Content" />
            </div>
            <h2
              className="font-display"
              style={{
                fontWeight: 600,
                fontSize: "36px",
                color: "var(--charcoal)",
                margin: "8px 0 16px 0",
              }}
            >
              Receipts Over Talk
            </h2>
            <p
              className="font-accent"
              style={{
                fontStyle: "italic",
                fontSize: "17px",
                color: "var(--gold-dark)",
              }}
            >
              Built By One. Backed By Systems.
            </p>
          </div>

          {/* Video grid */}
          <div
            className="grid gap-6 mx-auto"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              maxWidth: 960,
            }}
          >
            {videos.map((v) => (
              <div
                key={v.ep}
                className="overflow-hidden"
                style={{
                  borderRadius: 12,
                  border: "1px solid var(--parchment)",
                  backgroundColor: "#fff",
                }}
              >
                {/* Thumbnail placeholder */}
                <div
                  className="relative flex w-full items-center justify-center"
                  style={{
                    aspectRatio: "16/9",
                    backgroundColor: "var(--dark-bg)",
                  }}
                >
                  {/* Play button */}
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      backgroundColor: "rgba(255,255,255,0.1)",
                      border: "2px solid rgba(255,255,255,0.3)",
                    }}
                  >
                    <div
                      style={{
                        width: 0,
                        height: 0,
                        borderTop: "10px solid transparent",
                        borderBottom: "10px solid transparent",
                        borderLeft: "16px solid rgba(255,255,255,0.8)",
                        marginLeft: 4,
                      }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Episode badge */}
                  <div
                    className="font-tech absolute"
                    style={{
                      top: 10,
                      right: 10,
                      fontSize: "8px",
                      color: "rgba(255,255,255,0.35)",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                    }}
                  >
                    {v.ep}
                  </div>

                  {/* Category badge */}
                  <div
                    className="font-tech absolute"
                    style={{
                      bottom: 10,
                      left: 10,
                      padding: "3px 10px",
                      borderRadius: 4,
                      backgroundColor: v.catColor,
                      fontSize: "8px",
                      color: "#fff",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    {v.cat}
                  </div>
                </div>

                {/* Title */}
                <div style={{ padding: "16px 20px" }}>
                  <h3
                    className="font-display"
                    style={{
                      fontWeight: 600,
                      fontSize: "15px",
                      color: "var(--charcoal)",
                      lineHeight: 1.4,
                      margin: 0,
                    }}
                  >
                    {v.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 text-center">
            <CTAButton
              variant="dark"
              href="https://youtube.com/@watsonsaintsulne"
            >
              Watch on YouTube
            </CTAButton>
          </div>
        </div>
      </CrosshatchBg>
    </section>
  );
}
