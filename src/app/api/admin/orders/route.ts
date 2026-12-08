import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  isSupabaseServiceRoleConfigured,
} from "@/lib/supabase";

const ADMIN_COOKIE = "admin_auth";
const STATUSES = ["New", "Printing", "Shipped"] as const;

export async function PATCH(request: NextRequest) {
  const cookieStore = await cookies();
  if (cookieStore.get(ADMIN_COOKIE)?.value !== "1") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isSupabaseConfigured || !isSupabaseServiceRoleConfigured) {
    return NextResponse.json(
      {
        error:
          "Missing SUPABASE_SERVICE_ROLE_KEY in .env.local. Add it and restart the dev server.",
      },
      { status: 500 }
    );
  }

  try {
    const body = (await request.json()) as { id?: string; status?: string };
    if (
      !body.id ||
      !body.status ||
      !STATUSES.includes(body.status as (typeof STATUSES)[number])
    ) {
      return NextResponse.json(
        { error: "Valid order id and status are required." },
        { status: 400 }
      );
    }

    const adminClient = getSupabaseAdmin();
    const { error } = await adminClient
      .from("custom_orders")
      .update({ status: body.status })
      .eq("id", body.id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
