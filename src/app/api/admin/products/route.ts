import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  isSupabaseServiceRoleConfigured,
} from "@/lib/supabase";

const ADMIN_COOKIE = "admin_auth";

async function requireAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE)?.value === "1";
}

export async function POST(request: NextRequest) {
  if (!(await requireAdmin())) {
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
    const body = await request.json();
    const adminClient = getSupabaseAdmin();

    if (Array.isArray(body?.products)) {
      const { error } = await adminClient
        .from("products")
        .insert(body.products);
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }

    const { error } = await adminClient.from("products").insert(body);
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

export async function PATCH(request: NextRequest) {
  if (!(await requireAdmin())) {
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
    const body = (await request.json()) as {
      id?: string;
      name?: string;
      price?: number;
      image?: string;
      description?: string;
      size?: string;
      material?: string;
      model_url?: string | null;
    };

    if (!body.id) {
      return NextResponse.json(
        { error: "Product id is required." },
        { status: 400 }
      );
    }

    const { id, ...updates } = body;
    const adminClient = getSupabaseAdmin();
    const { error } = await adminClient
      .from("products")
      .update(updates)
      .eq("id", id);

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

export async function DELETE(request: NextRequest) {
  if (!(await requireAdmin())) {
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

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { error: "Product id is required." },
      { status: 400 }
    );
  }

  const adminClient = getSupabaseAdmin();
  const { error } = await adminClient.from("products").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
