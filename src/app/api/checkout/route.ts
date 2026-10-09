import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

// Stripe's Node SDK + webhook HMAC need the Node runtime, not Edge.
export const runtime = "nodejs";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://imwatson.io";

/**
 * DORMANT (v2 upgrade path). v1 takes money via Stripe Payment Links with no
 * backend; this route is only needed when an app graduates to a hosted
 * Checkout Session (e.g. to attach metadata and automate entitlement).
 *
 * Returns 501 until STRIPE_SECRET_KEY is set, so it ships safely today.
 *
 * Body: { priceId: string, mode?: "payment" | "subscription" }
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: "Checkout is not enabled yet. Use the Payment Link for now." },
      { status: 501 }
    );
  }

  try {
    const { priceId, mode } = (await request.json()) as {
      priceId?: string;
      mode?: "payment" | "subscription";
    };
    if (!priceId || typeof priceId !== "string") {
      return NextResponse.json({ error: "Missing priceId." }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: mode === "payment" ? "payment" : "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}/garden`,
      allow_promotion_codes: true,
    });

    if (!session.url) {
      return NextResponse.json({ error: "Stripe returned no checkout URL." }, { status: 500 });
    }

    // 303 so the browser issues a GET to Stripe's hosted page after the POST.
    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Checkout failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
