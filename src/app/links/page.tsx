import type { Metadata } from "next";
import { Monogram, CTAButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Watson Saintsulne — Links",
  description:
    "All of Watson Saintsulne's links in one place. YouTube, newsletter, social, consulting.",
  robots: { index: false, follow: true },
};

const primaryLinks = [
  { label: "Dance With Watson", href: "/dance" },
  { label: "Edenville Labs (AI)", href: "/edenville" },
  { label: "Subscribe to Undivided", href: "/undivided" },
];

const secondaryLinks = [
  { label: "Watch on YouTube", href: "https://youtube.com/@watsonsaintsulne" },
  { label: "Speaking Topics", href: "/speaking" },
  { label: "Book a Discovery Call", href: "/edenville#book" },
  { label: "Read the Blog", href: "/blog" },
];

const tertiaryLinks = [
  { label: "X / Twitter (@imwatson_os)", href: "https://x.com/imwatson_os" },
  { label: "Instagram (@i.m.watson)", href: "https://instagram.com/i.m.watson" },
  { label: "LinkedIn", href: "https://linkedin.com/in/watson-saintsulne" },
  { label: "YouTube (@watsonsaintsulne)", href: "https://youtube.com/@watsonsaintsulne" },
];

export default function LinksPage() {
  return (
    <main
      className="min-h-screen flex flex-col items-center"
      style={{
        backgroundColor: "var(--dark-bg)",
        padding: "60px 24px",
      }}
    >
      <div className="w-full" style={{ maxWidth: "400px" }}>
        {/* Header */}
        <div className="flex flex-col items-center" style={{ marginBottom: "40px" }}>
          <div style={{ marginBottom: "24px" }}>
            <Monogram size="xl" dark />
          </div>
          <p
            className="font-tagline text-center"
            style={{
              fontSize: "16px",
              fontStyle: "italic",
              color: "var(--gold)",
            }}
          >
            Watson Saintsulne
          </p>
        </div>

        {/* Primary Links — Ecosystem */}
        <div className="flex flex-col" style={{ gap: "12px", marginBottom: "32px" }}>
          {primaryLinks.map((link) => (
            <CTAButton
              key={link.label}
              variant="gradient"
              href={link.href}
              className="w-full"
            >
              {link.label}
            </CTAButton>
          ))}
        </div>

        {/* Secondary Links — Content + Work */}
        <div className="flex flex-col" style={{ gap: "12px", marginBottom: "32px" }}>
          {secondaryLinks.map((link) => (
            <CTAButton
              key={link.label}
              variant="outline"
              href={link.href}
              className="w-full"
            >
              {link.label}
            </CTAButton>
          ))}
        </div>

        {/* Tertiary Links — Social */}
        <div className="flex flex-col" style={{ gap: "12px" }}>
          {tertiaryLinks.map((link) => (
            <CTAButton
              key={link.label}
              variant="outlineLight"
              href={link.href}
              className="w-full"
            >
              {link.label}
            </CTAButton>
          ))}
        </div>

        {/* Footer */}
        <footer
          className="text-center"
          style={{
            marginTop: "64px",
            borderTop: "1px solid #333",
            paddingTop: "24px",
          }}
        >
          <p
            className="font-tech"
            style={{
              fontSize: "9px",
              color: "#666",
            }}
          >
            &copy; 2026 Watson Saintsulne. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
