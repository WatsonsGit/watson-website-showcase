import type { Metadata } from "next";
import { Nav, Footer } from "@/components/layout";
import { SectionTag, CTAButton, GradientBar, CornerAccent } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { edenvilleOffers } from "@/data/edenville-offers";

export const metadata: Metadata = {
  title: "Edenville Labs · AI Systems",
  description:
    "Edenville Labs builds AI systems for operators who refuse to split themselves in half. Custom agent teams, workflow automation, and AI operating systems. Book a discovery call.",
  alternates: { canonical: "https://imwatson.io/edenville" },
  openGraph: {
    title: "Edenville Labs · AI Systems | Watson Saintsulne",
    description:
      "Edenville Labs builds AI systems for operators who refuse to split themselves in half. Book a discovery call.",
    url: "/edenville",
    type: "website",
  },
};

const serviceSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Edenville Labs",
  description:
    "AI systems consultancy. Custom agent teams, workflow automation, and AI operating systems for founders and operators.",
  founder: { "@type": "Person", name: "Watson Saintsulne" },
  areaServed: "US",
  url: "https://imwatson.io/edenville",
};

const capabilities = [
  {
    tag: "AGENT TEAMS",
    name: "Custom AI Agent Teams",
    desc: "Autonomous agents that own real workflows, not chat toys. They run while you sleep and report like staff.",
  },
  {
    tag: "AUTOMATION",
    name: "Workflow Automation",
    desc: "The repetitive work that eats your week, mapped and handed to systems. You keep the judgment. The machine keeps the grind.",
  },
  {
    tag: "OPERATING SYSTEM",
    name: "AI Operating System",
    desc: "One connected system instead of fourteen disconnected tools. Your business runs like an agency without the agency headcount.",
  },
  {
    tag: "ADVISORY",
    name: "Strategy & Advisory",
    desc: "Where AI actually moves the needle for your business, and where it is theater. Direct answers, no hype tax.",
  },
];

const d5 = [
  { step: "D1", name: "Decide", desc: "What deserves a system and what deserves deletion. Most automation requests should be eliminations." },
  { step: "D2", name: "Design", desc: "The system on paper before a line of code. Clear inputs, clear outputs, clear ownership." },
  { step: "D3", name: "Delegate", desc: "The work moves to agents and automations. You stop being the bottleneck you built." },
  { step: "D4", name: "Do", desc: "Built, shipped, and running in your business, not a slide deck about your business." },
  { step: "D5", name: "Demonstrate", desc: "Proof in your numbers. Time returned, output up, headcount you did not have to hire." },
];

const forYou = [
  "You are multi-gifted and tired of being told to pick one lane",
  "You run lean and want to stay lean while output climbs",
  "You would rather install a system than manage more people",
  "You want AI that ships into your business, not a workshop about AI",
];

const notForYou = [
  "You want a chatbot demo to impress a board",
  "You want hype, buzzwords, and a logo wall",
  "You are not ready to change how the work actually flows",
];

const faqs = [
  {
    q: "What does an engagement cost?",
    a: "It depends on what you actually need, which is exactly what the discovery call is for. You leave that call with a clear picture of what to fix first, whether you work with me or not.",
  },
  {
    q: "Do you only work with technical founders?",
    a: "No. Most clients are operators who are excellent at their craft and buried in work a system should be doing. You bring the domain. I bring the build.",
  },
  {
    q: "How is this different from hiring an agency?",
    a: "An agency rents you people. I install a system you own. The goal is leverage that compounds, not a retainer that never ends.",
  },
  {
    q: "What is Edenville Labs?",
    a: "Edenville Labs LLC is the company behind the AI work. The personal brand and the lab share one conviction: division dilutes, clarity compounds.",
  },
];

export default function EdenvillePage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <Nav />
      <main>
        {/* SECTION 1 — HERO */}
        <section
          className="relative"
          style={{
            backgroundColor: "var(--dark-bg)",
            padding: "140px 24px 100px",
            overflow: "hidden",
          }}
        >
          <div
            className="pointer-events-none absolute"
            style={{
              top: "-20%",
              right: "-10%",
              width: 600,
              height: 600,
              background:
                "radial-gradient(circle, rgba(173,80,56,0.07) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />
          <div
            className="relative mx-auto"
            style={{ maxWidth: "860px", textAlign: "center" }}
          >
            <div className="flex justify-center">
              <SectionTag label="EDENVILLE LABS · AI SYSTEMS" light />
            </div>
            <h1
              className="font-display"
              style={{
                fontSize: "clamp(38px, 6vw, 64px)",
                fontWeight: 700,
                color: "var(--parchment)",
                lineHeight: 1.1,
                letterSpacing: "-1px",
                margin: "18px 0 22px",
              }}
            >
              AI systems for operators who
              <br />
              refuse to split themselves in half
            </h1>
            <p
              className="font-tagline"
              style={{
                fontSize: "clamp(18px, 2.4vw, 24px)",
                fontStyle: "italic",
                color: "var(--gold-light)",
                lineHeight: 1.5,
                maxWidth: "640px",
                margin: "0 auto 16px",
              }}
            >
              You are not too many things. You are under-systematized.
            </p>
            <p
              className="font-body"
              style={{
                fontSize: "16px",
                color: "#A8A8A8",
                lineHeight: 1.7,
                maxWidth: "560px",
                margin: "0 auto 36px",
              }}
            >
              I build the agent teams and automations that let one person run
              like an agency. The grind moves to machines. The judgment stays
              with you.
            </p>
            <div
              className="flex flex-col sm:flex-row items-center justify-center"
              style={{ gap: "14px" }}
            >
              <CTAButton variant="gradient" href={edenvilleOffers.discoveryCall}>
                Book a Discovery Call
              </CTAButton>
              <CTAButton variant="outlineLight" href="#how">
                See how I work
              </CTAButton>
            </div>
            <p
              className="font-tech"
              style={{
                fontSize: "11px",
                color: "var(--ember-light)",
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginTop: "32px",
                opacity: 0.75,
              }}
            >
              Edenville Labs LLC · Philadelphia · Remote-first
            </p>
          </div>
        </section>

        {/* SECTION 2 — THESIS */}
        <section
          style={{
            backgroundColor: "var(--dark-surface)",
            padding: "96px 24px",
            borderTop: "1px solid var(--dark-border)",
            borderBottom: "1px solid var(--dark-border)",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "720px" }}>
            <SectionTag label="The Thesis" light />
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(28px, 4vw, 38px)",
                fontWeight: 600,
                color: "var(--parchment)",
                lineHeight: 1.25,
                margin: "10px 0 24px",
              }}
            >
              Division dilutes. Clarity compounds.
            </h2>
            <div
              className="font-reading"
              style={{
                fontSize: "18px",
                color: "#B0B0B0",
                lineHeight: 1.85,
              }}
            >
              <p style={{ marginBottom: "22px" }}>
                Most operators do not have a talent problem. They have a
                leverage problem. The work that should run on rails runs on
                you, and the only fix on offer is to hire more people or work
                more hours.
              </p>
              <p style={{ marginBottom: "22px" }}>
                There is a third door. Build the system. Hand the repeatable
                work to agents that do not sleep, do not forget, and do not
                quit. Keep the part only you can do: the call, the taste, the
                conviction.
              </p>
              <p style={{ margin: 0 }}>
                That is the whole job. Not a chatbot. A business that runs
                without diluting the person who built it.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3 — WHAT I DO */}
        <section
          className="crosshatch-bg"
          style={{ backgroundColor: "var(--cream)", padding: "96px 24px" }}
        >
          <div className="mx-auto" style={{ maxWidth: "1040px" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <div className="flex justify-center">
                <SectionTag label="What I Build" />
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(28px, 4vw, 38px)",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  margin: "10px 0 0",
                }}
              >
                Four ways the work leaves your plate
              </h2>
            </div>
            <div
              className="grid gap-6"
              style={{
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(240px, 1fr))",
              }}
            >
              {capabilities.map((c) => (
                <div
                  key={c.name}
                  className="relative"
                  style={{
                    backgroundColor: "var(--parchment)",
                    borderRadius: "12px",
                    padding: "32px 28px",
                    border: "1px solid rgba(196,165,116,0.3)",
                  }}
                >
                  <CornerAccent position="top-left" size={22} />
                  <div
                    className="font-tech"
                    style={{
                      fontSize: "10px",
                      color: "var(--ember)",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      marginBottom: "14px",
                    }}
                  >
                    {c.tag}
                  </div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: "20px",
                      fontWeight: 600,
                      color: "var(--charcoal)",
                      marginBottom: "10px",
                    }}
                  >
                    {c.name}
                  </h3>
                  <p
                    className="font-body"
                    style={{
                      fontSize: "14px",
                      color: "#666",
                      lineHeight: 1.65,
                      margin: 0,
                    }}
                  >
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — THE D5 METHOD */}
        <section
          id="how"
          style={{
            backgroundColor: "var(--dark-bg)",
            padding: "96px 24px",
            scrollMarginTop: "80px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "980px" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <div className="flex justify-center">
                <SectionTag label="How I Work" light />
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(28px, 4vw, 38px)",
                  fontWeight: 600,
                  color: "var(--parchment)",
                  margin: "10px 0 12px",
                }}
              >
                The D5 Method
              </h2>
              <p
                className="font-body mx-auto"
                style={{
                  fontSize: "15px",
                  color: "#888",
                  lineHeight: 1.7,
                  maxWidth: "480px",
                }}
              >
                The same system I run my own businesses on. Nothing ships
                that does not survive all five.
              </p>
            </div>
            <div
              className="grid md:grid-cols-2"
              style={{ gap: "14px" }}
            >
              {d5.map((s, i) => (
                <div
                  key={s.step}
                  className="relative flex"
                  style={{
                    gap: "20px",
                    alignItems: "flex-start",
                    backgroundColor: "var(--dark-surface)",
                    borderRadius: "12px",
                    padding: "24px 28px",
                    border: "1px solid var(--dark-border)",
                    gridColumn: i === d5.length - 1 ? "1 / -1" : undefined,
                  }}
                >
                  <div
                    className="font-display"
                    style={{
                      fontSize: "22px",
                      fontWeight: 700,
                      color: "var(--ember-light)",
                      minWidth: "44px",
                    }}
                  >
                    {s.step}
                  </div>
                  <div>
                    <h3
                      className="font-display"
                      style={{
                        fontSize: "18px",
                        fontWeight: 600,
                        color: "var(--parchment)",
                        marginBottom: "6px",
                      }}
                    >
                      {s.name}
                    </h3>
                    <p
                      className="font-body"
                      style={{
                        fontSize: "14px",
                        color: "#999",
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 — WHO THIS IS FOR */}
        <section
          style={{ backgroundColor: "var(--warm-white)", padding: "96px 24px" }}
        >
          <div className="mx-auto" style={{ maxWidth: "900px" }}>
            <div style={{ textAlign: "center", marginBottom: "44px" }}>
              <div className="flex justify-center">
                <SectionTag label="Fit" />
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(28px, 4vw, 38px)",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  margin: "10px 0 0",
                }}
              >
                Honest about who this serves
              </h2>
            </div>
            <div
              className="grid gap-6"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
            >
              <div
                style={{
                  backgroundColor: "var(--cream)",
                  borderRadius: "12px",
                  padding: "32px 28px",
                  border: "1px solid rgba(92,122,107,0.35)",
                }}
              >
                <div
                  className="font-tech"
                  style={{
                    fontSize: "10px",
                    color: "var(--sage)",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    marginBottom: "18px",
                  }}
                >
                  A fit if
                </div>
                {forYou.map((t) => (
                  <p
                    key={t}
                    className="font-body"
                    style={{
                      fontSize: "15px",
                      color: "var(--charcoal)",
                      lineHeight: 1.55,
                      margin: "0 0 14px",
                      paddingLeft: "18px",
                      position: "relative",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        color: "var(--sage)",
                      }}
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    {t}
                  </p>
                ))}
              </div>
              <div
                style={{
                  backgroundColor: "var(--cream)",
                  borderRadius: "12px",
                  padding: "32px 28px",
                  border: "1px solid rgba(173,80,56,0.25)",
                }}
              >
                <div
                  className="font-tech"
                  style={{
                    fontSize: "10px",
                    color: "var(--ember)",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    marginBottom: "18px",
                  }}
                >
                  Not a fit if
                </div>
                {notForYou.map((t) => (
                  <p
                    key={t}
                    className="font-body"
                    style={{
                      fontSize: "15px",
                      color: "var(--charcoal)",
                      lineHeight: 1.55,
                      margin: "0 0 14px",
                      paddingLeft: "18px",
                      position: "relative",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        color: "var(--ember)",
                      }}
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    {t}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 — FAQ */}
        <section
          className="crosshatch-bg"
          style={{ backgroundColor: "var(--cream)", padding: "96px 24px" }}
        >
          <div className="mx-auto" style={{ maxWidth: "720px" }}>
            <SectionTag label="Questions" />
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(28px, 4vw, 38px)",
                fontWeight: 600,
                color: "var(--charcoal)",
                margin: "10px 0 36px",
              }}
            >
              Straight answers
            </h2>
            <div className="flex flex-col" style={{ gap: "28px" }}>
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: "19px",
                      fontWeight: 600,
                      color: "var(--charcoal)",
                      marginBottom: "8px",
                    }}
                  >
                    {f.q}
                  </h3>
                  <p
                    className="font-reading"
                    style={{
                      fontSize: "16px",
                      color: "#555",
                      lineHeight: 1.75,
                      margin: 0,
                    }}
                  >
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 — FINAL CTA */}
        <section
          id="book"
          style={{
            backgroundColor: "var(--dark-bg)",
            padding: "110px 24px",
            textAlign: "center",
            scrollMarginTop: "80px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "640px" }}>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(30px, 4.5vw, 44px)",
                fontWeight: 700,
                color: "var(--parchment)",
                lineHeight: 1.15,
                marginBottom: "18px",
              }}
            >
              Find out what to fix first
            </h2>
            <p
              className="font-body mx-auto"
              style={{
                fontSize: "17px",
                color: "#A0A0A0",
                lineHeight: 1.7,
                maxWidth: "520px",
                marginBottom: "32px",
              }}
            >
              You leave the call with a clear picture of where your business
              is losing time to work AI should handle. Whether you work with
              me or not.
            </p>
            <GradientBar
              width="48px"
              height={2}
              className="mx-auto"
            />
            <div style={{ marginTop: "32px" }}>
              <CTAButton variant="gradient" href={edenvilleOffers.discoveryCall}>
                Book a Discovery Call
              </CTAButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
