import { Box, Palette, Truck } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductCatalog } from "@/components/ProductCatalog";
import { siteConfig, type SiteFeature } from "@/config/site";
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
  title: `${siteConfig.siteName} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

function renderFeatureIcon(icon: SiteFeature["icon"]) {
  if (icon === "box") return <Box className="size-6" />;
  if (icon === "palette") return <Palette className="size-6" />;
  return <Truck className="size-6" />;
}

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
            {siteConfig.features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                  {renderFeatureIcon(feature.icon)}
                </span>
                <div>
                  <h2 className="font-heading text-base font-semibold text-foreground">
                    {feature.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <ProductCatalog products={productList} />
      </main>

      <Footer />
    </div>
  );
}
