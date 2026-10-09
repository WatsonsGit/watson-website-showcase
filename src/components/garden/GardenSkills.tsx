"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { gardenSkills, type GardenSkill } from "@/data/garden-skills";

const GREEN = "var(--garden-green)";

function SkillTag() {
  return (
    <span
      style={{
        fontFamily: "var(--font-tech)",
        fontSize: "9.5px",
        letterSpacing: "1.5px",
        textTransform: "uppercase",
        padding: "4px 9px",
        borderRadius: "99px",
        border: `1px solid ${GREEN}`,
        color: GREEN,
        background: "color-mix(in srgb, var(--garden-green) 13%, transparent)",
        fontWeight: 500,
        whiteSpace: "nowrap",
      }}
    >
      Skill
    </span>
  );
}

/**
 * Checkout-ready buy control. Goes live the moment a Stripe Payment Link is set
 * on the skill's commerce entry; until then it shows the buy flow as opening
 * soon (Stripe is not wired yet).
 */
function SkillCheckout({ skill }: { skill: GardenSkill }) {
  const label =
    (skill.commerce.kind === "stripe" && skill.commerce.label) || "Get this skill";
  const price = skill.price ? ` · ${skill.price}` : "";

  const buyStyle: CSSProperties = {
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
    border: "none",
  };

  const live =
    skill.commerce.kind === "stripe" && Boolean(skill.commerce.paymentLink);

  if (live && skill.commerce.kind === "stripe" && skill.commerce.paymentLink) {
    return (
      <a href={skill.commerce.paymentLink} target="_blank" rel="noopener noreferrer" style={buyStyle}>
        {label}
        {price} →
      </a>
    );
  }

  return (
    <div>
      <button type="button" style={{ ...buyStyle, opacity: 0.65, cursor: "default" }} aria-disabled="true" title="Secure checkout opening soon">
        {label}
        {price}
      </button>
      <p
        style={{
          fontFamily: "var(--font-tech)",
          fontSize: "10.5px",
          letterSpacing: "0.5px",
          color: "var(--garden-faint)",
          marginTop: "10px",
        }}
      >
        Secure checkout opening soon.
      </p>
    </div>
  );
}

function SkillCard({ skill, onSelect }: { skill: GardenSkill; onSelect: (s: GardenSkill) => void }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(skill)}
      aria-label={`${skill.name} — open details`}
      style={{
        position: "relative",
        textAlign: "left",
        borderRadius: "18px",
        padding: "22px 24px",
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
        e.currentTarget.style.borderColor = GREEN;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "var(--garden-border)";
      }}
    >
      <div aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "3px", background: GREEN }} />
      <div style={{ marginBottom: "12px" }}>
        <SkillTag />
      </div>
      <h3 style={{ fontFamily: "var(--font-garden-display)", fontWeight: 600, fontSize: "19px", letterSpacing: "0.2px", marginBottom: "8px" }}>
        {skill.name}
      </h3>
      <p style={{ color: "#8ba79c", fontSize: "13.5px", lineHeight: 1.6, margin: "0 0 16px", minHeight: "44px", fontWeight: 300 }}>
        {skill.pitch}
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          borderTop: "1px solid var(--garden-border)",
          paddingTop: "12px",
        }}
      >
        <span style={{ fontFamily: "var(--font-tech)", color: "var(--garden-green-light)", fontSize: "12.5px", fontWeight: 500 }}>
          {skill.price ?? "Coming soon"}
        </span>
        <span style={{ fontFamily: "var(--font-tech)", fontSize: "11.5px", color: "#8ba79c", letterSpacing: "0.3px" }}>
          View &amp; buy →
        </span>
      </div>
    </button>
  );
}

function SkillModal({ skill, onClose }: { skill: GardenSkill; onClose: () => void }) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${skill.name} details`}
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
          border: `1px solid ${GREEN}`,
          boxShadow: `0 30px 80px rgba(0,0,0,0.6), 0 0 40px -20px ${GREEN}`,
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

        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px", flexWrap: "wrap" }}>
          <h2 style={{ fontFamily: "var(--font-garden-display)", fontWeight: 700, fontSize: "24px" }}>{skill.name}</h2>
          <SkillTag />
        </div>

        <p style={{ color: "#a9c2b6", fontSize: "15.5px", lineHeight: 1.7, fontWeight: 300, marginBottom: "24px" }}>
          {skill.blurb}
        </p>

        <div style={{ borderTop: "1px solid var(--garden-border)", paddingTop: "20px" }}>
          <SkillCheckout skill={skill} />
        </div>
      </div>
    </div>
  );
}

export default function GardenSkills() {
  const [selected, setSelected] = useState<GardenSkill | null>(null);

  return (
    <section id="skills" style={{ maxWidth: "1180px", margin: "0 auto", padding: "8px 24px 40px" }}>
      <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 8px" }}>
        <div
          style={{
            fontFamily: "var(--font-tech)",
            fontSize: "11px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "var(--garden-green)",
            marginBottom: "14px",
          }}
        >
          Custom Skills
        </div>
        <h2 style={{ fontFamily: "var(--font-garden-display)", fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 700, lineHeight: 1.1 }}>
          Skills I built, yours to run
        </h2>
        <p style={{ color: "#8ba79c", fontSize: "15px", lineHeight: 1.6, marginTop: "14px", fontWeight: 300 }}>
          The Claude skills I built for my own work, packaged so you can install
          and run them too. Tap one to see what it does and grab it.
        </p>
      </div>

      <div
        style={{
          marginTop: "32px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {gardenSkills.map((skill) => (
          <SkillCard key={skill.slug} skill={skill} onSelect={setSelected} />
        ))}
      </div>

      {selected && <SkillModal skill={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
