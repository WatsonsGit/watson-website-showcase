import Stripe from "stripe";

let cached: Stripe | null = null;

/**
 * Lazily constructed Stripe client.
 *
 * Returns `null` when STRIPE_SECRET_KEY is unset, so v1 (Payment Links, no
 * backend) ships without keys and the dormant /api/checkout +
 * /api/webhooks/stripe routes no-op safely. Pinned to the SDK's own API
 * version (stripe@22.2.0 → '2026-05-27.dahlia').
 */
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!cached) {
    cached = new Stripe(key, { apiVersion: "2026-05-27.dahlia" });
  }
  return cached;
}
