import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { sendOrderConfirmationEmail } from "@/lib/email";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  isSupabaseServiceRoleConfigured,
  supabase,
} from "@/lib/supabase";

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

function generateOrderCode(): string {
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `PET-${randomPart}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      items?: CheckoutItemInput[];
      customerEmail?: string;
    };
    const items = body.items ?? [];
    const customerEmail = body.customerEmail?.trim() || null;

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
    }

    const secretKey = process.env.STRIPE_SECRET_KEY || PLACEHOLDER_TEST_KEY;

    if (secretKey.startsWith("sk_live_")) {
      return NextResponse.json(
        {
          error:
            "Live Stripe keys are disabled. Use Test Mode (sk_test_...).",
        },
        { status: 400 }
      );
    }

    const orderCode = generateOrderCode();
    const total = Math.round(
      items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    );

    if (isSupabaseConfigured) {
      const dbClient = isSupabaseServiceRoleConfigured
        ? getSupabaseAdmin()
        : supabase;

      const { error: orderError } = await dbClient.from("orders").insert({
        order_code: orderCode,
        customer_email: customerEmail,
        items,
        total,
        status: "New",
      });

      if (orderError) {
        return NextResponse.json(
          { error: `Failed to save order: ${orderError.message}` },
          { status: 500 }
        );
      }
    }

    if (customerEmail) {
      await sendOrderConfirmationEmail({
        to: customerEmail,
        orderCode,
        total,
      });
    }

    const emailQuery = customerEmail
      ? `&email=${encodeURIComponent(customerEmail)}`
      : "";

    if (secretKey === PLACEHOLDER_TEST_KEY) {
      return NextResponse.json({
        simulated: true,
        orderCode,
        total,
        redirectUrl: `/checkout/success?orderCode=${encodeURIComponent(orderCode)}&total=${total}${emailQuery}`,
      });
    }

    const stripe = new Stripe(secretKey);
    const origin = request.nextUrl.origin;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: customerEmail ?? undefined,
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
      success_url: `${origin}/checkout/success?orderCode=${encodeURIComponent(orderCode)}&total=${total}${emailQuery}`,
      cancel_url: `${origin}/checkout?canceled=true`,
    });

    return NextResponse.json({ url: session.url, orderCode, total });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to create checkout session.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
