import {
  CornerAccent,
  GradientBar,
  CrosshatchBg,
  NewsletterForm,
} from "@/components/ui";

export default function NewsletterCTA() {
  return (
    <section
      id="newsletter"
      className="relative"
      style={{
        backgroundColor: "var(--cream)",
        padding: "100px 24px",
      }}
    >
      <CrosshatchBg>
        <div
          className="relative mx-auto text-center"
          style={{ maxWidth: 600 }}
        >
          <CornerAccent position="top-left" size={36} />
          <CornerAccent position="top-right" size={36} />
          <CornerAccent position="bottom-left" size={36} />
          <CornerAccent position="bottom-right" size={36} />

          <div style={{ padding: "20px 0" }}>
            {/* Title */}
            <div
              className="font-display"
              style={{
                fontWeight: 600,
                fontSize: "48px",
                color: "var(--charcoal)",
                letterSpacing: "-1px",
                marginBottom: 4,
              }}
            >
              Undivided
              <span style={{ color: "var(--ember)" }}>.</span>
            </div>

            {/* Tagline */}
            <div
              className="font-accent"
              style={{
                fontStyle: "italic",
                fontSize: "18px",
                color: "var(--gold-dark)",
                marginBottom: 20,
              }}
            >
              2 minutes of true value on Tuesdays
            </div>

            <GradientBar
              width="48px"
              height={2}
              className="mx-auto mb-6"
            />

            {/* Description */}
            <p
              className="font-reading mx-auto"
              style={{
                fontSize: "16px",
                color: "#666",
                lineHeight: 1.8,
                maxWidth: 440,
                margin: "0 auto 32px",
              }}
            >
              One idea. One real example from my life or business. One
              thing you can act on this week. Under 500 words. Every
              Tuesday.
            </p>

            {/* Newsletter form */}
            <div
              className="mx-auto"
              style={{ maxWidth: 400, marginBottom: 16 }}
            >
              <NewsletterForm variant="inline" />
            </div>

            {/* Support text */}
            <p
              className="font-body"
              style={{
                fontSize: "11px",
                color: "#bbb",
                margin: 0,
              }}
            >
              Free forever &middot; No spam &middot; Unsubscribe anytime
            </p>
          </div>
        </div>
      </CrosshatchBg>
    </section>
  );
}
