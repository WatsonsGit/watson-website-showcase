import { GradientBar, CTAButton } from "@/components/ui";

export default function Hero() {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--dark-bg)",
        padding: "120px 24px 80px",
      }}
    >
      {/* Subtle ember glow — top-right */}
      <div
        className="pointer-events-none absolute"
        style={{
          top: "-20%",
          right: "-10%",
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(173,80,56,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      {/* Subtle gold glow — bottom-left */}
      <div
        className="pointer-events-none absolute"
        style={{
          bottom: "-15%",
          left: "-5%",
          width: 400,
          height: 400,
          background:
            "radial-gradient(circle, rgba(196,165,116,0.04) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div
        className="relative z-10 text-center"
        style={{ maxWidth: 800 }}
      >
        {/* Preheader */}
        <div
          className="font-tech"
          style={{
            fontSize: "10px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "var(--ember-light)",
            marginBottom: 28,
            opacity: 0.8,
          }}
        >
          AI Systems Builder &middot; Real Estate Operator &middot; Professional
          Dancer
        </div>

        {/* Name */}
        <h1
          className="font-display"
          style={{
            fontWeight: 700,
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            color: "var(--parchment)",
            lineHeight: 1.1,
            margin: "0 0 12px 0",
            letterSpacing: "-1px",
          }}
        >
          Watson Saintsulne
        </h1>

        {/* Gradient bar */}
        <GradientBar width="64px" height={2} className="mx-auto mb-7" />

        {/* Tagline */}
        <p
          className="font-tagline"
          style={{
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "24px",
            color: "var(--gold)",
            margin: "0 0 20px 0",
            lineHeight: 1.5,
          }}
        >
          Division Dilutes. Clarity Compounds.
        </p>

        {/* Subtitle */}
        <p
          className="font-body"
          style={{
            fontSize: "16px",
            color: "#888",
            maxWidth: 540,
            margin: "0 auto 40px",
            lineHeight: 1.7,
          }}
        >
          Helping multi-gifted solo founders stop living divided and start living
          defined&nbsp;&mdash; using AI to buy back time so their work compounds
          and their life stays whole.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <CTAButton variant="gradient" href="/edenville#book">
            Book a Discovery Call
          </CTAButton>
          <CTAButton variant="outlineLight" href="/undivided">
            Subscribe to Undivided
          </CTAButton>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 opacity-30" aria-hidden="true">
          <div
            className="mx-auto"
            style={{
              width: 1,
              height: 48,
              background: "linear-gradient(135deg, #AD5038, #C4A574)",
              borderRadius: 1,
            }}
          />
        </div>
      </div>
    </section>
  );
}
