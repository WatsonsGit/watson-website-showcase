import { SectionTag } from "@/components/ui";

const funnelItems = [
  {
    step: "01",
    name: "The Operator's Division Diagnostic",
    desc: "Free scorecard. 2 minutes. Find out where your clarity is leaking across 5 dimensions.",
    cta: "Coming Soon",
    type: "FREE",
    color: "var(--ember)",
    colorHex: "#AD5038",
  },
  {
    step: "02",
    name: "Undivided Newsletter",
    desc: "One idea. One testimony. One takeaway. Every Tuesday in under 500 words.",
    cta: "Subscribe Free",
    type: "FREE",
    color: "var(--gold)",
    colorHex: "#C4A574",
  },
  {
    step: "03",
    name: "The AI Performance Studio",
    desc: "Free Skool community. D5 Method overview, AI templates, curated resources, and discussion.",
    cta: "Coming Soon",
    type: "FREE",
    color: "var(--sage)",
    colorHex: "#5C7A6B",
  },
  {
    step: "04",
    name: "The Life Performance OS",
    desc: "Paid community. Full build tutorials, advanced workflows, monthly live sessions, direct access.",
    cta: "Coming Soon",
    type: "PAID",
    color: "var(--slate)",
    colorHex: "#4A5D6B",
  },
  {
    step: "05",
    name: "Life Performance Mastery",
    desc: "Application-only high-ticket program. For operators ready to install the full system.",
    cta: "Coming Soon",
    type: "APPLICATION",
    color: "var(--ember-deep)",
    colorHex: "#8B3A25",
  },
];

export default function Ecosystem() {
  return (
    <section
      id="ecosystem"
      className="relative"
      style={{
        backgroundColor: "var(--dark-bg)",
        padding: "100px 24px",
      }}
    >
      {/* Subtle center glow */}
      <div
        className="pointer-events-none absolute"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          background:
            "radial-gradient(circle, rgba(173,80,56,0.04) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div
        className="relative z-10 mx-auto"
        style={{ maxWidth: 960 }}
      >
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="flex justify-center">
            <SectionTag label="The Ecosystem" light />
          </div>
          <h2
            className="font-display"
            style={{
              fontWeight: 600,
              fontSize: "36px",
              color: "var(--parchment)",
              margin: "8px 0 16px 0",
            }}
          >
            From Diagnosis to Mastery
          </h2>
          <p
            className="font-body mx-auto"
            style={{
              fontSize: "15px",
              color: "#888",
              maxWidth: 500,
              lineHeight: 1.7,
            }}
          >
            Every entry point leads somewhere. Here&apos;s the path from
            scattered to aligned.
          </p>
        </div>

        {/* Funnel cards */}
        <div
          className="mx-auto flex flex-col items-center"
          style={{ gap: 16, maxWidth: 700 }}
        >
          {funnelItems.map((item) => (
            <div
              key={item.step}
              className="relative flex overflow-hidden w-full"
              style={{
                gap: 20,
                alignItems: "flex-start",
                backgroundColor: "var(--dark-surface)",
                borderRadius: 12,
                padding: "24px 28px",
                border: "1px solid var(--dark-border)",
              }}
            >
              {/* Left accent bar */}
              <div
                className="absolute top-0 left-0"
                style={{
                  width: 3,
                  height: "100%",
                  backgroundColor: item.colorHex,
                  opacity: 0.6,
                }}
                aria-hidden="true"
              />

              {/* Step number */}
              <div
                className="font-tech"
                style={{
                  fontSize: "11px",
                  color: item.colorHex,
                  opacity: 0.5,
                  minWidth: 24,
                  paddingTop: 2,
                }}
              >
                {item.step}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div
                  className="flex items-center"
                  style={{ gap: 10, marginBottom: 6 }}
                >
                  <h3
                    className="font-display"
                    style={{
                      fontWeight: 600,
                      fontSize: "17px",
                      color: "var(--parchment)",
                      margin: 0,
                    }}
                  >
                    {item.name}
                  </h3>
                  <span
                    className="font-tech"
                    style={{
                      fontSize: "8px",
                      color: item.colorHex,
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      opacity: 0.7,
                    }}
                  >
                    {item.type}
                  </span>
                </div>
                <p
                  className="font-body"
                  style={{
                    fontSize: "14px",
                    color: "#888",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {item.desc}
                </p>
              </div>

              {/* CTA text */}
              <div
                className="font-body cursor-pointer"
                style={{
                  fontWeight: 600,
                  fontSize: "10px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: "var(--ember-light)",
                  whiteSpace: "nowrap",
                  paddingTop: 4,
                }}
              >
                {item.cta} &rarr;
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
