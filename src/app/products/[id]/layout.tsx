import type { ReactNode } from "react";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  let product = products.find((item) => item.id === id) ?? null;

  if (isSupabaseConfigured) {
    try {
      const { data } = await supabase
        .from("products")
        .select("id, name, description, image")
        .eq("id", id)
        .maybeSingle();

      if (data) {
        product = {
          id: String(data.id),
          name: String(data.name),
          description: String(data.description),
          image: String(data.image),
          price: 0,
          size: "10cm",
          material: "PLA",
        };
      }
    } catch {
      // Fall back to static product data
    }
  }

  if (!product) {
    return buildPageMetadata({
      title: "Product Not Found",
      description: "The requested 3D pet figurine could not be found.",
      path: `/products/${id}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: product.name,
    description: product.description,
    path: `/products/${product.id}`,
    image: product.image,
  });
}

export default function ProductDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
