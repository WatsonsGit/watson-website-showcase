"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { gardenApps, type GardenApp, type GardenStatus } from "@/data/garden-apps";
import AppCommerceCTA from "@/components/garden/AppCommerceCTA";

const statusColor: Record<GardenStatus, string> = {
  Idea: "var(--garden-blue-light)",
  Building: "var(--garden-gold)",
  Beta: "var(--garden-green)",
  Live: "var(--garden-green-light)",
  Sunset: "var(--garden-faint)",
};

// Inner ring = flagship products; outer rings = client + internal builds.
// Each tuple: [radius as fraction of stage, duration seconds, reverse?]
const RINGS: { r: number; dur: number; rev: boolean }[] = [
  { r: 0.31, dur: 48, rev: false },
  { r: 0.41, dur: 64, rev: true },
  { r: 0.49, dur: 84, rev: false },
];
const RING_SIZES = [3, 3, 4]; // how many apps ride each ring (sums to 10)

function chunkByRing(apps: GardenApp[]): GardenApp[][] {
  const out: GardenApp[][] = [];
  let i = 0;
  for (const size of RING_SIZES) {
    out.push(apps.slice(i, i + size));
    i += size;
  }
  if (i < apps.length) out[out.length - 1].push(...apps.slice(i)); // overflow → outer ring
  return out;
}

function LogoMark({ app, size }: { app: GardenApp; size: number }) {
  if (app.logo) {
    return (
      <img
        src={app.logo}
        alt={`${app.name} logo`}
        style={{ width: "72%", height: "72%", objectFit: "contain" }}
      />
    );
  }
  // Glyph fallback for apps without a logo file.
  return (
    <span
      style={{
        fontFamily: "var(--font-garden-display)",
        fontWeight: 700,
        fontSize: size * 0.42,
        color: statusColor[app.status],
      }}
    >
      {app.icon}
    </span>
  );
}

function Chip({ app, onSelect }: { app: GardenApp; onSelect: (a: GardenApp) => void }) {
  const accent = statusColor[app.status];
  return (
    <button
      type="button"
      className="orbit-chip-btn"
      onClick={() => onSelect(app)}
      aria-label={`${app.name} — open details`}
      title={app.name}
      style={{
        display: "grid",
        placeItems: "center",
        width: "var(--chip)",
        height: "var(--chip)",
        borderRadius: "50%",
        background: "radial-gradient(circle at 30% 25%, rgba(30,44,54,0.96), rgba(13,17,23,0.96))",
        border: `1px solid ${accent}`,
        boxShadow: `0 0 18px -6px ${accent}, inset 0 0 14px rgba(0,0,0,0.5)`,
        cursor: "pointer",
        padding: 0,
        transition: "transform 220ms ease, box-shadow 220ms ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.16)";
        e.currentTarget.style.boxShadow = `0 0 28px -2px ${accent}, inset 0 0 14px rgba(0,0,0,0.5)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = `0 0 18px -6px ${accent}, inset 0 0 14px rgba(0,0,0,0.5)`;
      }}
    >
      <LogoMark app={app} size={56} />
    </button>
  );
}

function Orbit({ apps, onSelect }: { apps: GardenApp[]; onSelect: (a: GardenApp) => void }) {
  const rings = chunkByRing(apps);
  return (
    <div
      className="orbit-stage"
      style={
        {
          "--stage": "clamp(320px, 82vw, 640px)",
          "--chip": "clamp(44px, calc(var(--stage) * 0.10), 62px)",
        } as CSSProperties
      }
    >
      {/* Decorative orbit paths */}
      {RINGS.map((ring, ri) => (
        <div
          key={`ring-${ri}`}
          className="orbit-ring"
          style={{
            width: `calc(var(--stage) * ${ring.r * 2})`,
            height: `calc(var(--stage) * ${ring.r * 2})`,
          }}
        />
      ))}

      {/* Orbiting app logos */}
      {rings.map((ringApps, ri) => {
        const ring = RINGS[ri];
        return ringApps.map((app, j) => {
          const delay = -(j / ringApps.length) * ring.dur;
          return (
            <div
              key={app.slug}
              className={`orbit-arm${ring.rev ? " rev" : ""}`}
              style={
                {
                  "--orbit-r": `calc(var(--stage) * ${ring.r})`,
                  "--orbit-dur": `${ring.dur}s`,
                  "--orbit-delay": `${delay}s`,
                } as CSSProperties
              }
            >
              <div className="orbit-node">
                <div className="orbit-chip">
                  <Chip app={app} onSelect={onSelect} />
                </div>
              </div>
            </div>
          );
        });
      })}

      {/* Center — Edenville Labs mark, floating + pulsing */}
      <div className="orbit-center-pos" style={{ width: "calc(var(--stage) * 0.42)" }}>
        <div
          aria-hidden="true"
          className="orbit-glow"
          style={{
            position: "absolute",
            inset: "-30%",
            background: "radial-gradient(circle, rgba(37,176,106,0.30), transparent 68%)",
            filter: "blur(8px)",
            zIndex: -1,
          }}
        />
        <div className="orbit-center">
          <Image
            src="/garden/logos/edenville-labs.png"
            alt="Edenville Labs"
            width={1600}
            height={817}
            priority
            sizes="(max-width: 600px) 56vw, 300px"
            style={{ width: "100%", height: "auto" }}
          />
        </div>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: GardenStatus }) {
  const accent = statusColor[status];
  return (
    <span
      style={{
        fontFamily: "var(--font-tech)",
        fontSize: "9.5px",
        letterSpacing: "1px",
        textTransform: "uppercase",
        padding: "4px 9px",
        borderRadius: "99px",
        border: `1px solid ${accent}`,
        color: accent,
        background: `color-mix(in srgb, ${accent} 13%, transparent)`,
        fontWeight: 500,
        whiteSpace: "nowrap",
      }}
    >
      {status}
    </span>
  );
}

function Card({ app, onSelect }: { app: GardenApp; onSelect: (a: GardenApp) => void }) {
  const accent = statusColor[app.status];
  return (
    <button
      type="button"
      onClick={() => onSelect(app)}
      aria-label={`${app.name} — open details`}
      style={{
        position: "relative",
        textAlign: "left",
        borderRadius: "20px",
        padding: "24px",
        background: "linear-gradient(165deg, rgba(19,29,36,0.94), rgba(13,17,23,0.96))",
        border: "1px solid var(--garden-border)",
        overflow: "hidden",
        cursor: "pointer",
        font: "inherit",
        color: "var(--garden-fg)",
        transition: "transform 220ms ease, border-color 220ms ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.borderColor = accent;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "var(--garden-border)";
      }}
    >
      <div aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "3px", background: accent }} />
      <div
        style={{
          width: "50px",
          height: "50px",
          borderRadius: "14px",
          display: "grid",
          placeItems: "center",
          background: "radial-gradient(circle at 30% 25%, rgba(30,44,54,0.96), rgba(13,17,23,0.96))",
          border: `1px solid ${accent}`,
          marginBottom: "14px",
          boxShadow: `0 0 22px -10px ${accent}`,
          overflow: "hidden",
        }}
      >
        <LogoMark app={app} size={50} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "6px" }}>
        <h3 style={{ fontFamily: "var(--font-garden-display)", fontWeight: 600, fontSize: "20px", letterSpacing: "0.2px" }}>
          {app.name}
        </h3>
        <StatusPill status={app.status} />
      </div>
      <p style={{ color: "#8ba79c", fontSize: "14px", lineHeight: 1.6, margin: "10px 0 16px", minHeight: "46px", fontWeight: 300 }}>
        {app.pitch}
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          borderTop: "1px solid var(--garden-border)",
          paddingTop: "13px",
        }}
      >
        <div style={{ fontFamily: "var(--font-tech)", color: "var(--garden-green-light)", fontSize: "13px", fontWeight: 500 }}>
          {app.metric}
          <div style={{ color: "var(--garden-faint)", fontSize: "10.5px", marginTop: "1px", letterSpacing: "0.4px", fontWeight: 400 }}>
            {app.metricLabel}
          </div>
        </div>
        <span style={{ fontFamily: "var(--font-tech)", fontSize: "11.5px", color: "#8ba79c", letterSpacing: "0.3px" }}>
          Details →
        </span>
      </div>
    </button>
  );
}

function DetailModal({ app, onClose }: { app: GardenApp; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const accent = statusColor[app.status];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${app.name} details`}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "rgba(6,12,10,0.72)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        animation: "fade-in 200ms ease forwards",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "520px",
          maxHeight: "88vh",
          overflowY: "auto",
          borderRadius: "22px",
          padding: "34px 30px 30px",
          background: "linear-gradient(165deg, rgba(22,33,40,0.98), rgba(13,17,23,0.99))",
          border: `1px solid ${accent}`,
          boxShadow: `0 30px 80px rgba(0,0,0,0.6), 0 0 40px -20px ${accent}`,
          color: "var(--garden-fg)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            border: "1px solid var(--garden-border)",
            background: "rgba(13,17,23,0.8)",
            color: "#8ba79c",
            cursor: "pointer",
            fontSize: "16px",
            lineHeight: 1,
          }}
        >
          ×
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              flex: "none",
              borderRadius: "18px",
              display: "grid",
              placeItems: "center",
              background: "radial-gradient(circle at 30% 25%, rgba(30,44,54,0.96), rgba(13,17,23,0.96))",
              border: `1px solid ${accent}`,
              boxShadow: `0 0 26px -10px ${accent}`,
              overflow: "hidden",
            }}
          >
            <LogoMark app={app} size={64} />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <h2 style={{ fontFamily: "var(--font-garden-display)", fontWeight: 700, fontSize: "24px" }}>{app.name}</h2>
              <StatusPill status={app.status} />
            </div>
            <div
              style={{
                fontFamily: "var(--font-tech)",
                fontSize: "10.5px",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "var(--garden-faint)",
                marginTop: "4px",
              }}
            >
              {app.category} · {app.metric} {app.metricLabel}
            </div>
          </div>
        </div>

        <p style={{ color: "#a9c2b6", fontSize: "15.5px", lineHeight: 1.7, fontWeight: 300, marginBottom: "22px" }}>
          {app.blurb}
        </p>

        <div style={{ borderTop: "1px solid var(--garden-border)", paddingTop: "18px" }}>
          <AppCommerceCTA commerce={app.commerce} fallbackLink={app.link} />
        </div>
      </div>
    </div>
  );
}

export default function GardenShowcase() {
  const [selected, setSelected] = useState<GardenApp | null>(null);

  return (
    <>
      {/* ORBIT HERO */}
      <section style={{ padding: "48px 24px 36px", display: "grid", placeItems: "center" }}>
        <Orbit apps={gardenApps} onSelect={setSelected} />
        <p
          style={{
            fontFamily: "var(--font-tech)",
            fontSize: "11px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "var(--garden-faint)",
            marginTop: "18px",
            textAlign: "center",
          }}
        >
          Hover to pause · tap any logo to look inside
        </p>
      </section>

      {/* STATUS LEGEND */}
      <section
        style={{
          maxWidth: "1180px",
          margin: "8px auto 0",
          padding: "0 24px",
          display: "flex",
          gap: "8px 22px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {(["Idea", "Building", "Beta", "Live", "Sunset"] as GardenStatus[]).map((s) => (
          <span
            key={s}
            style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-tech)", fontSize: "12px", color: "#8ba79c" }}
          >
            <span
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "50%",
                background: statusColor[s],
                boxShadow: `0 0 10px ${statusColor[s]}`,
              }}
            />
            {s}
          </span>
        ))}
      </section>

      {/* ROSTER GRID */}
      <section
        id="all-builds"
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "24px 24px 60px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: "24px",
        }}
      >
        {gardenApps.map((app) => (
          <Card key={app.slug} app={app} onSelect={setSelected} />
        ))}
      </section>

      {selected && <DetailModal app={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
