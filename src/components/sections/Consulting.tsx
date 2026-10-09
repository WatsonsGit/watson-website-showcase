import { SectionTag, GradientBar, CTAButton } from "@/components/ui";

const services = [
  {
    price: "Free",
    name: "Discovery Call",
    desc: "30-min diagnostic. Free. Value-first.",
  },
  {
    price: "Scoped",
    name: "AI Audit & Blueprint",
    desc: "Full workflow analysis with implementation roadmap.",
  },
  {
    price: "$500\u2013$5K+",
    name: "Custom Build & Advisory",
    desc: "Agent builds, workflow automation, ongoing advisory.",
  },
];

export default function Consulting() {
  return (
    <section
      id="consulting"
      style={{
        backgroundColor: "var(--dark-surface)",
        padding: "100px 24px",
        borderTop: "1px solid var(--dark-border)",
        borderBottom: "1px solid var(--dark-border)",
      }}
    >
      <div
        className="mx-auto text-center"
        style={{ maxWidth: 720 }}
      >
        <div className="flex justify-center">
          <SectionTag label="For Business Leaders" light />
        </div>

        <h2
          className="font-display"
          style={{
            fontWeight: 600,
            fontSize: "36px",
            color: "var(--parchment)",
            margin: "8px 0 20px 0",
            lineHeight: 1.25,
          }}
        >
          AI Implementation That
          <br />
          Actually Gets Installed
        </h2>

        <p
          className="font-reading mx-auto"
          style={{
            fontSize: "17px",
            color: "#888",
            lineHeight: 1.8,
            maxWidth: 560,
            margin: "0 auto 20px",
          }}
        >
          You&apos;ll leave with a clear picture of what to fix first
          &mdash; whether you work with me or not. I map where your
          business is losing time to work AI should handle, then build
          the system to get it back.
        </p>

        <GradientBar
          width="48px"
          height={2}
          className="mx-auto mb-8"
        />

        {/* Services grid */}
        <div
          className="grid gap-5"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            marginBottom: 40,
          }}
        >
          {services.map((s) => (
            <div
              key={s.name}
              className="text-left"
              style={{
                backgroundColor: "var(--dark-elevated)",
                borderRadius: 10,
                padding: "24px 20px",
                border: "1px solid var(--dark-border)",
              }}
            >
              <div
                className="font-body"
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  color: "var(--ember-light)",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                {s.price}
              </div>
              <div
                className="font-display"
                style={{
                  fontWeight: 600,
                  fontSize: "16px",
                  color: "var(--parchment)",
                  marginBottom: 8,
                }}
              >
                {s.name}
              </div>
              <p
                className="font-body"
                style={{
                  fontSize: "13px",
                  color: "#777",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <CTAButton variant="gradient" href="/edenville">
          Explore AI Work
        </CTAButton>
      </div>
    </section>
  );
}
