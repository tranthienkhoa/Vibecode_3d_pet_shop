import { NextRequest, NextResponse } from "next/server";
import { sendCustomOrderAdminEmail } from "@/lib/email";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  isSupabaseServiceRoleConfigured,
  supabase,
} from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      petName?: string;
      petType?: string;
      size?: string;
      note?: string;
      imageUrl?: string;
    };

    const petName = body.petName?.trim() || "";
    const petType = body.petType?.trim() || "Dog";
    const size = body.size?.trim() || "M";
    const note = body.note?.trim() || "";
    const imageUrl = body.imageUrl || "";

    if (!imageUrl) {
      return NextResponse.json(
        { error: "Please upload a photo of your pet." },
        { status: 400 }
      );
    }

    if (!petName) {
      return NextResponse.json(
        { error: "Please enter your pet's name." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured) {
      return NextResponse.json(
        { error: "Supabase is not configured. Please check .env.local." },
        { status: 500 }
      );
    }

    const dbClient = isSupabaseServiceRoleConfigured
      ? getSupabaseAdmin()
      : supabase;

    const { error: insertError } = await dbClient.from("custom_orders").insert({
      pet_name: petName,
      pet_type: petType,
      size,
      note,
      image_url: imageUrl,
      status: "New",
    });

    if (insertError) {
      return NextResponse.json(
        { error: `Failed to save order: ${insertError.message}` },
        { status: 500 }
      );
    }

    const emailResult = await sendCustomOrderAdminEmail({
      petName,
      petType,
      size,
      note,
    });

    return NextResponse.json({
      ok: true,
      emailSent: emailResult.sent,
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error while submitting your custom order." },
      { status: 500 }
    );
  }
}
