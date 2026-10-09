import { NextResponse } from "next/server";

// TODO: Connect to Beehiiv API
// POST https://api.beehiiv.com/v2/publications/{publicationId}/subscriptions
// Headers: Authorization: Bearer {BEEHIIV_API_KEY}
// Body: { email, reactivate_existing: true, send_welcome_email: true }

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email." },
        { status: 400 }
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email." },
        { status: 400 }
      );
    }

    // TODO: Send to Beehiiv API here
    // const res = await fetch(
    //   `https://api.beehiiv.com/v2/publications/${process.env.BEEHIIV_PUBLICATION_ID}/subscriptions`,
    //   {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: `Bearer ${process.env.BEEHIIV_API_KEY}`,
    //     },
    //     body: JSON.stringify({
    //       email,
    //       reactivate_existing: true,
    //       send_welcome_email: true,
    //     }),
    //   }
    // );

    return NextResponse.json({
      success: true,
      message: "Thanks for subscribing!",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
