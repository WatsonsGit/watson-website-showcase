import type { Metadata } from "next";
import { Nav, Footer } from "@/components/layout";
import { CrosshatchBg } from "@/components/ui";

export const metadata: Metadata = {
  title: "What I Use — Tools, Stack & Systems",
  description:
    "The complete tools, AI models, software, and systems Watson Saintsulne uses to run multiple businesses as one person.",
};

interface ToolItem {
  name: string;
  description: string;
}

interface ToolCategory {
  title: string;
  items: ToolItem[];
}

const categories: ToolCategory[] = [
  {
    title: "AI Tools",
    items: [
      {
        name: "Claude / Anthropic",
        description:
          "Primary AI partner. Handles writing, analysis, code, and strategic thinking.",
      },
      {
        name: "Cursor",
        description:
          "AI-first code editor. Where all the building happens.",
      },
      {
        name: "n8n",
        description:
          "Workflow automation. Connects everything without code.",
      },
      {
        name: "Perplexity",
        description:
          "AI-powered research. Faster than Google for real answers.",
      },
      {
        name: "ElevenLabs",
        description:
          "Voice AI. Text-to-speech for content and automation.",
      },
    ],
  },
  {
    title: "Hardware",
    items: [
      {
        name: "MacBook Pro M3",
        description: "Primary machine. Fast enough to never wait.",
      },
      {
        name: "iPhone 15 Pro",
        description: "Capture, record, manage. The mobile office.",
      },
      {
        name: "AirPods Pro",
        description: "Noise cancellation for deep work blocks.",
      },
      {
        name: "Sony A6400",
        description: "YouTube camera. Clean 4K without the complexity.",
      },
      {
        name: "Elgato Key Light",
        description: "Consistent lighting for every video.",
      },
    ],
  },
  {
    title: "Software",
    items: [
      {
        name: "VS Code",
        description:
          "When I need more than Cursor. Extensions and flexibility.",
      },
      {
        name: "Figma",
        description: "Design exploration. Mockups before code.",
      },
      {
        name: "Notion",
        description:
          "Knowledge base and documentation. Not task management.",
      },
      {
        name: "Loom",
        description: "Async video communication. Faster than meetings.",
      },
    ],
  },
  {
    title: "Productivity",
    items: [
      {
        name: "Cal.com",
        description: "Scheduling without the back and forth.",
      },
      {
        name: "Beehiiv",
        description: "Newsletter platform. Undivided lives here.",
      },
      {
        name: "Vercel",
        description: "Deployment. Push and it\u2019s live.",
      },
      {
        name: "GitHub",
        description: "Version control. Every project, every commit.",
      },
    ],
  },
  {
    title: "Content Creation",
    items: [
      {
        name: "CapCut",
        description:
          "Video editing. Faster than Premiere for short-form.",
      },
      {
        name: "Canva Pro",
        description: "Thumbnails and graphics. Speed over perfection.",
      },
      {
        name: "OBS Studio",
        description: "Screen recording and streaming setup.",
      },
      {
        name: "Descript",
        description: "Transcript-first editing. Write your video.",
      },
    ],
  },
  {
    title: "Real Estate",
    items: [
      {
        name: "PropStream",
        description: "Deal sourcing and property data analysis.",
      },
      {
        name: "Batch Leads",
        description: "Skip tracing and lead generation.",
      },
      {
        name: "REsimpli",
        description: "CRM for the deal pipeline.",
      },
      {
        name: "DealMachine",
        description: "Driving for dollars app.",
      },
    ],
  },
  {
    title: "Dance",
    items: [
      {
        name: "DJ.Studio",
        description: "Music editing for performances and socials.",
      },
      {
        name: "Salsa Rhythm App",
        description: "Timing practice. Fundamentals always.",
      },
    ],
  },
];

export default function UsesPage() {
  return (
    <>
      <Nav />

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
              What I Use
            </h1>
            <p
              className="font-accent"
              style={{
                fontSize: "20px",
                fontStyle: "italic",
                color: "var(--gold)",
                margin: 0,
              }}
            >
              Tools, hardware, and systems that power the operation.
            </p>
          </div>
        </section>
      </CrosshatchBg>

      <CrosshatchBg>
        <section
          style={{
            backgroundColor: "var(--cream)",
            padding: "0 24px 80px",
          }}
        >
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            {categories.map((category) => (
              <div key={category.title} style={{ marginTop: "64px" }}>
                <h2
                  className="font-display"
                  style={{
                    fontSize: "28px",
                    fontWeight: 600,
                    color: "var(--charcoal)",
                    marginBottom: "32px",
                  }}
                >
                  {category.title}
                </h2>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "12px",
                        alignItems: "baseline",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        className="font-body"
                        style={{
                          fontSize: "14px",
                          fontWeight: 600,
                          color: "var(--charcoal)",
                          flexShrink: 0,
                        }}
                      >
                        {item.name}
                      </span>
                      <span
                        className="hidden md:inline font-body"
                        style={{
                          fontSize: "13px",
                          color: "#999",
                        }}
                        aria-hidden="true"
                      >
                        &mdash;
                      </span>
                      <p
                        className="font-body"
                        style={{
                          fontSize: "13px",
                          color: "#666",
                          margin: 0,
                          maxWidth: "600px",
                          lineHeight: 1.5,
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <p
              className="font-mono"
              style={{
                fontSize: "10px",
                color: "#999",
                marginTop: "80px",
              }}
            >
              Last updated: April 2026
            </p>
          </div>
        </section>
      </CrosshatchBg>

      <Footer />
    </>
  );
}
