import { NextRequest, NextResponse } from "next/server";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  isSupabaseServiceRoleConfigured,
  supabase,
} from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase() || "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured) {
      console.info(
        `[Newsletter] Supabase not configured. Simulated subscription for ${email}.`
      );
      return NextResponse.json({
        ok: true,
        message: "Thanks for subscribing! You are on the list.",
      });
    }

    const dbClient = isSupabaseServiceRoleConfigured
      ? getSupabaseAdmin()
      : supabase;

    const { error } = await dbClient
      .from("newsletter_subscribers")
      .insert({ email });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json({
          ok: true,
          alreadySubscribed: true,
          message: "You are already subscribed to our newsletter!",
        });
      }
      return NextResponse.json(
        { error: `Failed to subscribe: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thanks for subscribing! You are on the list.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error while subscribing." },
      { status: 500 }
    );
  }
}
