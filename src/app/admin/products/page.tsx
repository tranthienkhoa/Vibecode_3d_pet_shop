import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LogOut, Package, ShoppingBag } from "lucide-react";
import { AdminProductsManager } from "@/components/AdminProductsManager";
import { Header } from "@/components/Header";
import { products as fallbackProducts, type Product } from "@/data/products";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  isSupabaseServiceRoleConfigured,
  supabase,
} from "@/lib/supabase";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Admin Products",
  description: "3D Pet Shop admin dashboard for managing catalog products.",
  path: "/admin/products",
  noIndex: true,
});

const ADMIN_COOKIE = "admin_auth";

export default async function AdminProductsPage() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get(ADMIN_COOKIE)?.value === "1";

  if (!isAuthenticated) {
    redirect("/admin");
  }

  async function logoutAction() {
    "use server";
    const store = await cookies();
    store.delete(ADMIN_COOKIE);
    redirect("/admin");
  }

  let productList: Product[] = [];
  let fetchError: string | null = null;

  if (!isSupabaseConfigured) {
    fetchError = "Supabase is not configured in .env.local.";
    productList = fallbackProducts;
  } else {
    const client = isSupabaseServiceRoleConfigured
      ? getSupabaseAdmin()
      : supabase;
    const { data, error } = await client
      .from("products")
      .select("*")
      .order("name", { ascending: true });

    if (error) {
      fetchError = error.message;
      productList = fallbackProducts;
    } else if (!data || data.length === 0) {
      if (isSupabaseServiceRoleConfigured) {
        const { error: seedError } = await getSupabaseAdmin()
          .from("products")
          .upsert(fallbackProducts, { onConflict: "id" });

        if (seedError) {
          fetchError = `Auto-seed failed: ${seedError.message}`;
        }
      }
      productList = fallbackProducts;
    } else {
      productList = data.map((row) => ({
        id: String(row.id),
        name: String(row.name),
        price: Number(row.price),
        image: String(row.image),
        description: String(row.description),
        size: String(row.size ?? "10cm"),
        material: String(row.material ?? "PLA"),
        model_url: row.model_url ? String(row.model_url) : null,
      }));
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Add, edit, delete, or bulk import store products
            </p>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              <LogOut className="size-4" />
              <span>Sign Out</span>
            </button>
          </form>
        </div>

        <nav
          aria-label="Admin sections"
          className="mt-6 flex items-center gap-2 border-b border-border pb-3"
        >
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <ShoppingBag className="size-4" />
            <span>Custom Orders</span>
          </Link>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-container px-4 py-2 text-sm font-semibold text-on-primary-container"
          >
            <Package className="size-4" />
            <span>Products</span>
          </Link>
        </nav>

        <AdminProductsManager
          initialProducts={productList}
          isSupabaseConfigured={isSupabaseConfigured}
          initialError={fetchError}
        />
      </main>
    </div>
  );
}
