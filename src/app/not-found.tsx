import { Monogram, CTAButton } from "@/components/ui";

export default function NotFound() {
  return (
    <main
      className="flex flex-col items-center justify-center"
      style={{
        backgroundColor: "var(--dark-bg)",
        minHeight: "100vh",
        padding: "24px",
      }}
    >
      <div style={{ marginBottom: "24px" }}>
        <Monogram size="lg" dark />
      </div>

      <span
        className="font-body gradient-text"
        style={{
          fontSize: "64px",
          fontWeight: 700,
          lineHeight: 1,
          background: "linear-gradient(135deg, #AD5038, #C4A574)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        404
      </span>

      <h1
        className="font-display"
        style={{
          fontSize: "24px",
          fontWeight: 600,
          color: "var(--parchment)",
          marginTop: "16px",
        }}
      >
        Page not found
      </h1>

      <p
        className="font-body"
        style={{
          fontSize: "14px",
          color: "#888",
          marginTop: "12px",
          textAlign: "center",
          maxWidth: "360px",
        }}
      >
        The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
      </p>

      <div style={{ marginTop: "32px" }}>
        <CTAButton variant="outline" href="/">
          Back to Home
        </CTAButton>
      </div>

      <p
        className="font-tagline"
        style={{
          fontSize: "14px",
          fontStyle: "italic",
          color: "var(--gold)",
          marginTop: "48px",
          opacity: 0.5,
        }}
      >
        Division Dilutes. Clarity Compounds.
      </p>
    </main>
  );
}
