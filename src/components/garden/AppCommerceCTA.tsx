import Link from "next/link";
import type { CSSProperties } from "react";
import type { AppCommerce } from "@/data/garden-apps";

/**
 * Renders the single CTA in a Garden app card, switching on the app's
 * `commerce.kind`. Slots into the card's existing bottom-right link position
 * and matches its typography (var(--font-tech), 11.5px).
 *
 *   appStore / stripe → external <a> (target=_blank, rel=noopener noreferrer)
 *   waitlist / contact → internal <Link> (mailto: falls back to <a>)
 *   comingSoon         → static, non-clickable badge
 *   no commerce        → legacy `fallbackLink` (internal <Link>)
 *
 * Purely presentational — no client state, so it stays a server component.
 */

type FallbackLink = { label: string; href: string } | null;

const baseLink: CSSProperties = {
  fontFamily: "var(--font-tech)",
  fontSize: "11.5px",
  textDecoration: "none",
  letterSpacing: "0.3px",
  whiteSpace: "nowrap",
};

const mutedLink: CSSProperties = { ...baseLink, color: "#8ba79c" };

const buyLink: CSSProperties = {
  ...baseLink,
  color: "var(--garden-green-light)",
  fontWeight: 600,
};

const badge: CSSProperties = {
  ...baseLink,
  color: "var(--garden-faint)",
  cursor: "default",
};

function ExternalCTA({ href, label, style }: { href: string; label: string; style: CSSProperties }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={style}>
      {label} ↗
    </a>
  );
}

function InternalCTA({ href, label }: { href: string; label: string }) {
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={mutedLink}>
        {label} ↗
      </a>
    );
  }
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} style={mutedLink}>
        {label} →
      </a>
    );
  }
  return (
    <Link href={href} style={mutedLink}>
      {label} →
    </Link>
  );
}

function Badge({ label }: { label: string }) {
  return <span style={badge}>{label}</span>;
}

export default function AppCommerceCTA({
  commerce,
  fallbackLink,
}: {
  commerce?: AppCommerce;
  fallbackLink?: FallbackLink;
}) {
  // No commerce declared → legacy link, else nothing.
  if (!commerce) {
    if (!fallbackLink) return null;
    return <InternalCTA href={fallbackLink.href} label={fallbackLink.label} />;
  }

  switch (commerce.kind) {
    case "appStore": {
      if (commerce.webPaymentLink) {
        // Companion subscription sold on the web alongside the store link.
        return (
          <span style={{ display: "inline-flex", gap: "14px", alignItems: "center" }}>
            {commerce.appStoreUrl ? (
              <ExternalCTA
                href={commerce.appStoreUrl}
                label={commerce.label ?? "App Store"}
                style={mutedLink}
              />
            ) : (
              <Badge label={commerce.label ?? "App Store soon"} />
            )}
            <ExternalCTA
              href={commerce.webPaymentLink}
              label={commerce.webLabel ?? "Get web access"}
              style={buyLink}
            />
          </span>
        );
      }
      return commerce.appStoreUrl ? (
        <ExternalCTA
          href={commerce.appStoreUrl}
          label={commerce.label ?? "Download on the App Store"}
          style={mutedLink}
        />
      ) : (
        <Badge label={commerce.label ?? "App Store soon"} />
      );
    }

    case "stripe": {
      // v1 takes money via a Payment Link. A priceId alone (v2 hosted Checkout)
      // stays a badge until the dormant /api/checkout route is switched on.
      if (commerce.paymentLink) {
        const label = commerce.label ?? (commerce.price ? `Subscribe · ${commerce.price}` : "Get access");
        return <ExternalCTA href={commerce.paymentLink} label={label} style={buyLink} />;
      }
      return <Badge label={commerce.label ?? "Coming soon"} />;
    }

    case "waitlist":
      return <InternalCTA href={commerce.href ?? "/undivided"} label={commerce.label ?? "Join waitlist"} />;

    case "contact":
      return <InternalCTA href={commerce.href} label={commerce.label ?? "Get in touch"} />;

    case "comingSoon":
      return <Badge label={commerce.label ?? "Coming soon"} />;
  }
}
