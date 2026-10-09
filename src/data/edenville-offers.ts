/**
 * Edenville Labs CTA URLs - single source of truth for every CTA on /edenville.
 *
 * Mirrors the dance-offers.ts pattern: edit this one file and every matching
 * button on the site updates.
 */

const CAL_BASE = "https://cal.com/watson-saintsulne";

export const edenvilleOffers = {
  // Primary CTA - free 30-minute discovery call to scope an Edenville engagement.
  // Cal.com event id 5916883, created via API on 2026-06-05.
  discoveryCall: `${CAL_BASE}/edenville-discovery-call`,

  // Edenville Labs general inquiry fallback.
  email: "mailto:watson@edenvillelabs.com?subject=AI%20Project%20Inquiry",
} as const;
