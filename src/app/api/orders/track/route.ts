import { NextRequest, NextResponse } from "next/server";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  isSupabaseServiceRoleConfigured,
  supabase,
} from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim();
  if (!query) {
    return NextResponse.json(
      { error: "Please enter an order code or email." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 500 }
    );
  }

  try {
    const client = isSupabaseServiceRoleConfigured
      ? getSupabaseAdmin()
      : supabase;

    const isEmail = query.includes("@");
    const dbQuery = client
      .from("orders")
      .select("id, order_code, customer_email, items, total, status, created_at")
      .order("created_at", { ascending: false });

    const { data, error } = isEmail
      ? await dbQuery.ilike("customer_email", query)
      : await dbQuery.ilike("order_code", query);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ orders: data ?? [] });
  } catch {
    return NextResponse.json(
      { error: "Failed to look up order." },
      { status: 500 }
    );
  }
}
