import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

/**
 * DORMANT (v2 upgrade path). Fulfills purchases when an app needs automated
 * entitlement. No-ops with 200 until BOTH the Stripe client (STRIPE_SECRET_KEY)
 * and STRIPE_WEBHOOK_SECRET exist, so it ships safely today.
 *
 * Security invariants when live:
 *   - read the RAW body via request.text() FIRST (never request.json()), or
 *     signature verification breaks;
 *   - verify the `stripe-signature` header against STRIPE_WEBHOOK_SECRET;
 *   - dedupe on event.id, because Stripe retries deliver duplicates.
 *
 * NOTE: the in-memory `processed` set resets on cold start. Swap for durable
 * storage (e.g. Vercel KV) before relying on it at scale.
 */
const processed = new Set<string>();

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json({ received: true, dormant: true });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header." }, { status: 400 });
  }

  const payload = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, secret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (processed.has(event.id)) {
    return NextResponse.json({ received: true, duplicate: true });
  }
  processed.add(event.id);

  switch (event.type) {
    case "checkout.session.completed":
      // TODO(v2): fulfill — issue a license, unlock the account, or email
      // the access link. Stripe is the source of truth; never trust the
      // success page redirect as proof of payment.
      break;
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
