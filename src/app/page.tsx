import Link from "next/link";
import { Box, Palette, PawPrint, Truck } from "lucide-react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { products as fallbackProducts, type Product } from "@/data/products";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  isSupabaseServiceRoleConfigured,
  supabase,
} from "@/lib/supabase";

export const dynamic = "force-dynamic";

async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured) {
    return fallbackProducts;
  }

  try {
    const { data, error } = await supabase.from("products").select("*");
    if (error) {
      return fallbackProducts;
    }

    if (!data || data.length === 0) {
      if (isSupabaseServiceRoleConfigured) {
        try {
          await getSupabaseAdmin()
            .from("products")
            .upsert(fallbackProducts, { onConflict: "id" });
        } catch {
          // Ignore seed error
        }
      }
      return fallbackProducts;
    }

    return data.map((row) => ({
      id: String(row.id),
      name: String(row.name),
      price: Number(row.price),
      image: String(row.image),
      description: String(row.description),
      size: String(row.size ?? "10cm"),
      material: String(row.material ?? "PLA"),
      model_url: row.model_url ? String(row.model_url) : null,
    }));
  } catch {
    return fallbackProducts;
  }
}

export default async function Home() {
  const productList = await getProducts();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        <Hero />

        <section
          aria-label="Studio highlights"
          className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:pb-14"
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                <Box className="size-6" />
              </span>
              <div>
                <h2 className="font-heading text-base font-semibold text-foreground">
                  Free 3D Sculpt Proof
                </h2>
                <p className="text-sm text-muted-foreground">
                  Preview and approve your 3D model before we print.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                <Palette className="size-6" />
              </span>
              <div>
                <h2 className="font-heading text-base font-semibold text-foreground">
                  Eco-Friendly Matte PLA
                </h2>
                <p className="text-sm text-muted-foreground">
                  Fine 0.05mm precision detail with smooth satin finish.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                <Truck className="size-6" />
              </span>
              <div>
                <h2 className="font-heading text-base font-semibold text-foreground">
                  Insured Studio Delivery
                </h2>
                <p className="text-sm text-muted-foreground">
                  Cushioned keepsake boxes shipped safely to your door.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="shop"
          className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-20"
        >
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Signature Pet Figurines
              </h2>
              <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                10cm eco-friendly PLA figurines crafted to order
              </p>
            </div>
            <p className="text-sm font-semibold text-muted-foreground tabular-nums">
              Showing {productList.length} figurines
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productList.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <PawPrint className="size-4" />
              </span>
              <span className="font-heading text-lg font-bold text-foreground">
                3D Pet Shop
              </span>
            </div>
            <p className="max-w-prose text-sm text-muted-foreground">
              Custom 3D printed pet figurines sculpted and hand-finished with
              care for pet lovers everywhere.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-heading text-sm font-semibold text-foreground">
              Shop
            </h3>
            <Link
              href="/"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              All Figurines
            </Link>
            <Link
              href="/custom"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Custom Photo Order
            </Link>
            <Link
              href="/cart"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Shopping Cart
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-heading text-sm font-semibold text-foreground">
              Studio Promise
            </h3>
            <p className="text-sm text-muted-foreground">
              30-day happiness guarantee · Free 3D sculpt proof before printing
              · Plant-based matte PLA
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
