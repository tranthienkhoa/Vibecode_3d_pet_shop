import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// NOTE: Test Mode only. Replace this placeholder with your real Stripe Test Secret Key
// in .env.local (STRIPE_SECRET_KEY=sk_test_...) before running live Stripe Checkout tests.
const PLACEHOLDER_TEST_KEY = "sk_test_placeholder_replace_with_real_key";

interface CheckoutItemInput {
  id: string;
  name: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { items?: CheckoutItemInput[] };
    const items = body.items ?? [];

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty." },
        { status: 400 }
      );
    }

    const secretKey = process.env.STRIPE_SECRET_KEY || PLACEHOLDER_TEST_KEY;

    if (secretKey.startsWith("sk_live_")) {
      return NextResponse.json(
        { error: "Live Stripe keys are disabled. Use Test Mode (sk_test_...)." },
        { status: 400 }
      );
    }

    if (secretKey === PLACEHOLDER_TEST_KEY) {
      return NextResponse.json({
        simulated: true,
        message:
          "Stripe Test Mode simulated: add STRIPE_SECRET_KEY (sk_test_...) to .env.local to redirect to real Stripe Checkout.",
      });
    }

    const stripe = new Stripe(secretKey);
    const origin = request.nextUrl.origin;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: items.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: `${item.name} - ${item.size} (${item.color})`,
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      success_url: `${origin}/checkout?success=true`,
      cancel_url: `${origin}/checkout?canceled=true`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create checkout session.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
