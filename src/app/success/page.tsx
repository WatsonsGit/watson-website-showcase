import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/layout";

export const metadata: Metadata = {
  title: "Thank you · Edenville Labs",
  description: "Your purchase is confirmed.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://imwatson.io/success" },
};

/**
 * Post-checkout landing for Stripe Payment Links and the dormant hosted
 * Checkout route (success_url → /success?session_id={CHECKOUT_SESSION_ID}).
 *
 * Soft confirmation only. It is NOT proof of payment — real fulfillment comes
 * from the Stripe webhook. Anyone can hit this URL.
 */
export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  return (
    <>
      <Nav />
      <main
        className="garden-mode"
        style={{
          backgroundColor: "var(--garden-bg)",
          color: "var(--garden-fg)",
          fontFamily: "var(--font-garden-body)",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 24px 80px",
        }}
      >
        <div style={{ maxWidth: "560px", textAlign: "center" }}>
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
            Edenville Labs
          </div>
          <h1
            style={{
              fontFamily: "var(--font-garden-display)",
              fontSize: "clamp(34px, 5vw, 48px)",
              fontWeight: 700,
              lineHeight: 1.08,
              marginBottom: "16px",
            }}
          >
            You&rsquo;re in.
          </h1>
          <p
            style={{
              color: "#8ba79c",
              fontSize: "16px",
              lineHeight: 1.65,
              fontWeight: 300,
              marginBottom: "30px",
            }}
          >
            Payment confirmed. A receipt is on its way to your email, and access
            details follow shortly. Questions? Just reply to the receipt.
          </p>

          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/garden"
              style={{
                fontFamily: "var(--font-garden-body)",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
                color: "#06120e",
                background: "var(--garden-grad-main)",
                padding: "13px 28px",
                borderRadius: "99px",
                boxShadow: "0 10px 30px rgba(37,176,106,0.32)",
              }}
            >
              Back to the Garden →
            </Link>
            <Link
              href="/undivided"
              style={{
                fontFamily: "var(--font-garden-body)",
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
                color: "var(--garden-fg)",
                border: "1px solid var(--garden-border)",
                padding: "12px 26px",
                borderRadius: "99px",
              }}
            >
              Follow the build
            </Link>
          </div>

          {session_id ? (
            <p
              style={{
                fontFamily: "var(--font-tech)",
                fontSize: "10.5px",
                letterSpacing: "0.5px",
                color: "var(--garden-faint)",
                marginTop: "34px",
                wordBreak: "break-all",
              }}
            >
              Ref: {session_id}
            </p>
          ) : null}
        </div>
      </main>
      <Footer />
    </>
  );
}
