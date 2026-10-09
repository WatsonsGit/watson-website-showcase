import {
  SectionTag,
  CornerAccent,
  CategoryPill,
  CrosshatchBg,
} from "@/components/ui";

const cards = [
  {
    icon: "AI",
    category: "ai-systems" as const,
    title: "AI Systems Builder",
    desc: "Building autonomous agent teams and AI operating systems for solopreneurs. Founder of Edenville Labs LLC.",
  },
  {
    icon: "RE",
    category: "take-action" as const,
    categoryText: "Entrepreneurship",
    title: "Real Estate Operator",
    desc: "Six-figure wholesaler running The Covenant Real Estate Investment Group. Service-first, faith-driven deal making.",
  },
  {
    icon: "D",
    category: "philosophy" as const,
    categoryText: "Mastery",
    title: "Professional Dancer",
    desc: "Over a decade of salsa and bachata. Competition winner, international performer, community instructor in Philadelphia.",
  },
];

export default function IntegratedFounder() {
  return (
    <section
      style={{
        backgroundColor: "var(--warm-white)",
        padding: "100px 24px",
      }}
    >
      <CrosshatchBg>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          {/* Header */}
          <div className="mb-14 text-center">
            <SectionTag label="The Integrated Founder" />

            <h2
              className="font-display"
              style={{
                fontWeight: 600,
                fontSize: 36,
                color: "var(--charcoal)",
                margin: "8px 0 16px 0",
              }}
            >
              One Mission. Many Expressions.
            </h2>

            <p
              className="font-tagline mx-auto"
              style={{
                fontStyle: "italic",
                fontSize: 17,
                color: "var(--gold-dark)",
                maxWidth: 500,
              }}
            >
              Alignment Over Amputation
            </p>
          </div>

          {/* 3-column grid */}
          <div
            className="integrated-founder-grid grid gap-6"
            style={{
              gridTemplateColumns: "repeat(3, 1fr)",
            }}
          >
            {cards.map((card) => (
              <div
                key={card.title}
                className="relative transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 12,
                  padding: 32,
                  border: "1px solid var(--parchment)",
                }}
              >
                <CornerAccent position="top-left" size={20} />
                <CornerAccent position="bottom-right" size={20} />

                {/* Icon */}
                <div
                  className="mb-5 flex items-center justify-center font-display"
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 10,
                    background: "linear-gradient(135deg, #AD5038, #C4A574)",
                    fontWeight: 700,
                    fontSize: 16,
                    color: "#fff",
                  }}
                >
                  {card.icon}
                </div>

                {/* Category pill */}
                <CategoryPill
                  category={card.category}
                  text={card.categoryText}
                />

                {/* Title */}
                <h3
                  className="font-display"
                  style={{
                    fontWeight: 600,
                    fontSize: 20,
                    color: "var(--charcoal)",
                    margin: "16px 0 10px 0",
                  }}
                >
                  {card.title}
                </h3>

                {/* Description */}
                <p
                  className="font-reading"
                  style={{
                    fontSize: 15,
                    color: "#666",
                    lineHeight: 1.75,
                    margin: 0,
                  }}
                >
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </CrosshatchBg>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 768px) {
          .integrated-founder-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
