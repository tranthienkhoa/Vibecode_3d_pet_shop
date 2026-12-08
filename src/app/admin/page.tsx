import Link from "next/link";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Lock, LogOut, Package, ShoppingBag } from "lucide-react";
import { Header } from "@/components/Header";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Admin Orders",
  description: "3D Pet Shop admin dashboard for managing custom pet orders.",
  path: "/admin",
  noIndex: true,
});

const ADMIN_COOKIE = "admin_auth";
const STATUSES = ["New", "Printing", "Shipped"] as const;

interface CustomOrderRow {
  id: string;
  pet_name: string;
  pet_type: string;
  size: string;
  note: string | null;
  status: string;
  created_at: string;
}

function getStatusBadgeClass(status: string): string {
  switch (status) {
    case "Shipped":
      return "bg-success-container text-on-success-container";
    case "Printing":
      return "bg-warning-container text-on-warning-container";
    default:
      return "bg-primary-container text-on-primary-container";
  }
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; updateError?: string }>;
}) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get(ADMIN_COOKIE)?.value === "1";
  const resolvedSearchParams = await searchParams;
  const hasLoginError = resolvedSearchParams.error === "1";
  const updateError = resolvedSearchParams.updateError ?? null;

  async function loginAction(formData: FormData) {
    "use server";
    const password = String(formData.get("password") ?? "");
    const expectedPassword = process.env.ADMIN_PASSWORD;

    if (expectedPassword && password === expectedPassword) {
      const store = await cookies();
      store.set(ADMIN_COOKIE, "1", {
        httpOnly: true,
        path: "/",
        sameSite: "lax",
      });
      redirect("/admin");
    }

    redirect("/admin?error=1");
  }

  async function logoutAction() {
    "use server";
    const store = await cookies();
    store.delete(ADMIN_COOKIE);
    redirect("/admin");
  }

  async function updateStatusAction(formData: FormData) {
    "use server";
    const cookieStore = await cookies();
    if (cookieStore.get(ADMIN_COOKIE)?.value !== "1") {
      redirect("/admin");
    }
    const id = String(formData.get("id") ?? "");
    const status = String(formData.get("status") ?? "");
    if (!id || !STATUSES.includes(status as (typeof STATUSES)[number])) {
      return;
    }
    const adminClient = getSupabaseAdmin();
    const { error } = await adminClient
      .from("custom_orders")
      .update({ status })
      .eq("id", id);
    if (error) {
      redirect(`/admin?updateError=${encodeURIComponent(error.message)}`);
    }
    revalidatePath("/admin");
    redirect("/admin");
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Header />
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
          <form
            action={loginAction}
            className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
          >
            <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
              <Lock className="size-5" />
            </div>
            <div>
              <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                Admin Login
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter the admin password to view and manage custom orders.
              </p>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-foreground"
              >
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                required
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
              />
            </div>
            {hasLoginError && (
              <p className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive">
                Incorrect password.
              </p>
            )}
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-6 py-3.5 text-[15px] font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
            >
              Sign In
            </button>
          </form>
        </main>
      </div>
    );
  }

  let orders: CustomOrderRow[] = [];
  let fetchError: string | null = null;

  if (!isSupabaseConfigured) {
    fetchError = "Supabase is not configured in .env.local.";
  } else {
    const adminClient = getSupabaseAdmin();
    const { data, error } = await adminClient
      .from("custom_orders")
      .select("id, pet_name, pet_type, size, note, status, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      fetchError = error.message;
    } else if (data) {
      orders = data as CustomOrderRow[];
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Custom Orders Admin
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage incoming 3D pet figurine requests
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
            className="inline-flex items-center gap-2 rounded-xl bg-primary-container px-4 py-2 text-sm font-semibold text-on-primary-container"
          >
            <ShoppingBag className="size-4" />
            <span>Custom Orders</span>
          </Link>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Package className="size-4" />
            <span>Products</span>
          </Link>
        </nav>

        {updateError && (
          <div className="mt-6 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive">
            Failed to update order status: {updateError}
          </div>
        )}

        {fetchError ? (
          <div className="mt-8 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive">
            Failed to load custom orders: {fetchError}
          </div>
        ) : orders.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground shadow-sm">
            No custom orders yet.
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:p-6"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-heading text-lg font-semibold text-foreground">
                      {order.pet_name}
                    </h2>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                      {order.pet_type} · Size {order.size}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClass(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </div>
                  {order.note && (
                    <p className="text-sm text-muted-foreground">
                      Note: {order.note}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {STATUSES.map((statusOption) => {
                    const isActive = order.status === statusOption;
                    return (
                      <form key={statusOption} action={updateStatusAction}>
                        <input type="hidden" name="id" value={order.id} />
                        <input
                          type="hidden"
                          name="status"
                          value={statusOption}
                        />
                        <button
                          type="submit"
                          className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                            isActive
                              ? "bg-primary text-primary-foreground shadow-xs"
                              : "border border-border bg-card text-foreground hover:bg-secondary"
                          }`}
                        >
                          {statusOption}
                        </button>
                      </form>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
