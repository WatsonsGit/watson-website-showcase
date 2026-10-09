import { SectionTag } from "@/components/ui";

const steps = [
  {
    name: "Decide",
    desc: "Define the mission. Delete the noise. Declare the standard.",
    code: "// clarity",
    color: "#AD5038",
  },
  {
    name: "Design",
    desc: "Draft the week. Discipline the day. Defend the deep work.",
    code: "// structure",
    color: "#C4A574",
  },
  {
    name: "Delegate",
    desc: "Automate the admin. Offload the overload. Return the time.",
    code: "// leverage",
    color: "#5C7A6B",
  },
  {
    name: "Do",
    desc: "Execute with discipline. Ship the work. Close the gap.",
    code: "// action",
    color: "#4A5D6B",
  },
  {
    name: "Demonstrate",
    desc: "Document the journey. Share the receipts. Prove the path.",
    code: "// proof",
    color: "#C4694F",
  },
];

export default function D5Method() {
  return (
    <section
      id="method"
      className="relative"
      style={{
        backgroundColor: "var(--dark-bg)",
        padding: "100px 24px",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Header */}
        <div className="mb-14 text-center">
          <SectionTag label="Signature Framework" light />

          <h2
            className="font-display"
            style={{
              fontWeight: 600,
              fontSize: 40,
              color: "var(--parchment)",
              lineHeight: 1.2,
              margin: "8px 0 16px 0",
            }}
          >
            The D5 Method
          </h2>

          <p
            className="font-tagline mx-auto"
            style={{
              fontStyle: "italic",
              fontSize: 18,
              color: "var(--gold-light)",
              maxWidth: 480,
            }}
          >
            Five decisions that turn scattered operators into aligned builders
          </p>
        </div>

        {/* 5-column grid */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 12,
          }}
        >
          {steps.map((step, i) => (
            <div
              key={step.name}
              className="relative overflow-hidden text-center"
              style={{
                backgroundColor: "var(--dark-surface)",
                borderRadius: 12,
                padding: "24px 16px",
                border: "1px solid var(--dark-border)",
              }}
            >
              {/* Top accent line */}
              <div
                className="absolute left-0 right-0 top-0"
                style={{
                  height: 2,
                  backgroundColor: step.color,
                }}
                aria-hidden="true"
              />

              {/* Step number */}
              <div
                className="font-body gradient-text"
                style={{
                  fontWeight: 700,
                  fontSize: 32,
                  marginBottom: 8,
                }}
              >
                D{i + 1}
              </div>

              {/* Name */}
              <div
                className="font-display"
                style={{
                  fontWeight: 600,
                  fontSize: 16,
                  color: "var(--parchment)",
                  marginBottom: 10,
                }}
              >
                {step.name}
              </div>

              {/* Description */}
              <p
                className="font-body"
                style={{
                  fontSize: 12,
                  color: "#777",
                  lineHeight: 1.6,
                  margin: "0 0 12px 0",
                }}
              >
                {step.desc}
              </p>

              {/* Code comment */}
              <div
                className="font-tech"
                style={{
                  fontSize: 9,
                  color: "#444",
                }}
              >
                {step.code}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 768px) {
          #method .grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          #method .grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
