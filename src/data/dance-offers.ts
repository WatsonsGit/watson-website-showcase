/**
 * Dance booking URLs — single source of truth for every CTA on /dance.
 *
 * Update this file whenever a Cal.com event URL or Stripe Payment Link changes.
 * The /dance page imports from here, so a one-line edit ripples to every
 * matching button on the site.
 *
 * Cal.com event URLs follow the pattern:
 *   https://cal.com/watson-saintsulne/<event-slug>
 *
 * Every URL below is a real, bookable Cal.com event type. 4-pack tiers
 * use recurring events (4 sessions, weekly cadence by default).
 */

const CAL_BASE = "https://cal.com/watson-saintsulne";

export const danceOffers = {
  // Discovery call (free, low-friction front door)
  discovery: `${CAL_BASE}/free-15-min-dance-discovery-call`,

  // Single lessons + 4-pack recurring lessons
  bachata: {
    online: `${CAL_BASE}/bachata-private-lesson-online`,
    inPerson: `${CAL_BASE}/bachata-private-lesson-in-person-philly`,
    onlinePack: `${CAL_BASE}/bachata-online-4-pack`,
    inPersonPack: `${CAL_BASE}/bachata-philly-4-pack`,
  },

  salsa: {
    online: `${CAL_BASE}/salsa-online`,
    inPerson: `${CAL_BASE}/salsa-philly`,
    onlinePack: `${CAL_BASE}/salsa-online-4-pack`,
    inPersonPack: `${CAL_BASE}/salsa-philly-4-pack`,
  },

  // Catch-all profile page — shows every active event type on Cal.com
  profile: CAL_BASE,
} as const;
