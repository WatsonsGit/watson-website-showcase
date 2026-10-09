import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/layout";
import JsonLd from "@/components/JsonLd";
import GardenShowcase from "@/components/garden/GardenShowcase";
import GardenSkills from "@/components/garden/GardenSkills";
import { gardenApps, type GardenStatus } from "@/data/garden-apps";

export const metadata: Metadata = {
  title: "The Garden of Edenville Labs",
  description:
    "Inside the lab: a living ecosystem of apps and tools built in public. ChatFill PDF, Happy Hour Finance, My Parents, CLAVE, Replica CRM, and more, orbiting Edenville Labs.",
  alternates: { canonical: "https://imwatson.io/garden" },
  openGraph: {
    title: "The Garden of Edenville Labs",
    description:
      "A living ecosystem of apps and tools built in public. The workshop side of Edenville Labs.",
    url: "/garden",
    type: "website",
  },
};

const collectionSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "The Garden of Edenville Labs",
  description:
    "Edenville Labs product showcase: live, in-beta, and in-build apps from Watson Saintsulne.",
  url: "https://imwatson.io/garden",
  isPartOf: { "@type": "WebSite", name: "Watson Saintsulne", url: "https://imwatson.io" },
};

const statusOrder: GardenStatus[] = ["Idea", "Building", "Beta", "Live", "Sunset"];

const recentlyShipped = [
  { app: "ChatFill PDF", note: "Empty-state, one-tap retry, and screen-reader labels landed." },
  { app: "Replica CRM", note: "76 closings and $716K in fees now tracked in the dashboard." },
  { app: "Happy Hour Finance", note: "8,368 transactions synced live." },
  { app: "My Parents", note: "Shared care calendar and AI lab explainers in private beta." },
  { app: "CLAVE", note: "9:16 reel export working end to end." },
];

export default function GardenPage() {
  const counts = gardenApps.reduce<Record<string, number>>((acc, a) => {
    acc[a.status] = (acc[a.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <JsonLd data={collectionSchema} />
      <Nav />
      <main
        className="garden-mode"
        style={{
          backgroundColor: "var(--garden-bg)",
          color: "var(--garden-fg)",
          fontFamily: "var(--font-garden-body)",
          minHeight: "100vh",
        }}
      >
        {/* Layered background */}
        <div
          aria-hidden="true"
          style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: "var(--garden-grad-radial)", pointerEvents: "none" }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            opacity: 0.5,
            backgroundImage: "repeating-linear-gradient(58deg, rgba(37,176,106,0.045) 0 1px, transparent 1px 26px)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          {/* HERO */}
          <section style={{ padding: "128px 24px 8px", textAlign: "center", maxWidth: "880px", margin: "0 auto" }}>
            <div
              style={{
                fontFamily: "var(--font-tech)",
                fontSize: "11px",
                letterSpacing: "5px",
                textTransform: "uppercase",
                color: "var(--garden-green)",
                marginBottom: "18px",
              }}
            >
              Edenville Labs · The Garden
            </div>
            <h1
              style={{
                fontFamily: "var(--font-garden-display)",
                fontSize: "clamp(34px, 5.4vw, 58px)",
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: "-0.5px",
              }}
            >
              The{" "}
              <span
                style={{
                  background: "var(--garden-grad-text)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Garden
              </span>{" "}
              of Edenville Labs
            </h1>
            <p
              style={{
                color: "#8ba79c",
                fontSize: "17px",
                lineHeight: 1.65,
                margin: "20px auto 0",
                maxWidth: "600px",
                fontWeight: 300,
              }}
            >
              Every product here started as a tool I needed, then grew into
              something other people could use. Live, in beta, or mid-build,
              this is the real-time record of the work, orbiting the lab that
              grows it.
            </p>
          </section>

          {/* ORBIT + LEGEND + ROSTER + DETAIL (interactive) */}
          <GardenShowcase />

          {/* CUSTOM SKILLS (sellable, checkout-ready) */}
          <GardenSkills />

          {/* RECENTLY SHIPPED */}
          <section style={{ maxWidth: "1180px", margin: "0 auto", padding: "0 24px 8px" }}>
            <div
              style={{
                border: "1px solid var(--garden-border)",
                borderRadius: "14px",
                background: "rgba(19,29,36,0.65)",
                backdropFilter: "blur(8px)",
                overflow: "hidden",
                display: "flex",
                alignItems: "stretch",
              }}
            >
              <div
                style={{
                  flex: "none",
                  fontFamily: "var(--font-tech)",
                  fontSize: "11px",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#06120e",
                  background: "var(--garden-grad-main)",
                  padding: "13px 16px",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                Recently shipped
              </div>
              <div
                style={{
                  padding: "12px 18px",
                  fontSize: "13.5px",
                  color: "#8ba79c",
                  fontWeight: 300,
                  lineHeight: 1.5,
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                {recentlyShipped.slice(0, 3).map((s) => (
                  <div key={s.app}>
                    <span style={{ color: "var(--garden-green-light)", fontWeight: 500 }}>{s.app}:</span> {s.note}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SCOREBOARD */}
          <section
            style={{
              maxWidth: "1180px",
              margin: "0 auto",
              padding: "32px 24px 40px",
              display: "flex",
              gap: "34px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Scoreboard label="builds in the lab" value={gardenApps.length} />
            {statusOrder.filter((s) => (counts[s] ?? 0) > 0).map((s) => (
              <Scoreboard key={s} label={s} value={counts[s] ?? 0} />
            ))}
          </section>

          {/* FINAL CTA */}
          <section
            style={{
              maxWidth: "720px",
              margin: "0 auto 80px",
              padding: "40px 30px",
              border: "1px solid var(--garden-border)",
              borderRadius: "22px",
              background: "linear-gradient(165deg, rgba(19,29,36,0.6), rgba(13,17,23,0.6))",
              position: "relative",
              overflow: "hidden",
              textAlign: "center",
            }}
          >
            <div
              aria-hidden="true"
              style={{ position: "absolute", inset: 0, background: "radial-gradient(400px 200px at 50% 0, rgba(37,176,106,0.14), transparent 70%)" }}
            />
            <div style={{ position: "relative" }}>
              <h3 style={{ fontFamily: "var(--font-garden-display)", fontSize: "26px", fontWeight: 600, marginBottom: "10px" }}>
                Watch the builds grow.
              </h3>
              <p style={{ color: "#8ba79c", fontSize: "15px", marginBottom: "22px", fontWeight: 300 }}>
                New ships, lessons, and the occasional spectacular failure, posted as they happen.
              </p>
              <Link
                href="/undivided"
                style={{
                  display: "inline-block",
                  fontFamily: "var(--font-garden-body)",
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "0.3px",
                  textDecoration: "none",
                  color: "#06120e",
                  background: "var(--garden-grad-main)",
                  padding: "13px 28px",
                  borderRadius: "99px",
                  boxShadow: "0 10px 30px rgba(37,176,106,0.32)",
                }}
              >
                Follow the build ↗
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Scoreboard({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontFamily: "var(--font-garden-display)",
          fontSize: "34px",
          fontWeight: 700,
          background: "var(--garden-grad-text)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          display: "block",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: "var(--font-tech)",
          fontSize: "10.5px",
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          color: "var(--garden-faint)",
        }}
      >
        {label}
      </div>
    </div>
  );
}
