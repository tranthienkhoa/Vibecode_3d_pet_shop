"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Box, CheckCircle2, ShoppingBag, Star } from "lucide-react";
import { Header } from "@/components/Header";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { products, type Product } from "@/data/products";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const Viewer3D = dynamic(
  () => import("@/components/Viewer3D").then((m) => m.Viewer3D),
  { ssr: false }
);

const SIZES = [
  { label: "S", dimension: "8cm", extraPrice: 0 },
  { label: "M", dimension: "10cm", extraPrice: 10 },
  { label: "L", dimension: "15cm", extraPrice: 20 },
] as const;

const COLORS = ["White", "Black", "Brown", "Pink"] as const;

const COLOR_SWATCHES: Record<(typeof COLORS)[number], string> = {
  White: "bg-[#FFFFFF]",
  Black: "bg-[#2B2118]",
  Brown: "bg-[#8B5E3C]",
  Pink: "bg-[#F4A5AE]",
};

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const fallbackProduct =
    products.find((item) => item.id === params.id) ?? null;
  const [product, setProduct] = useState<Product | null>(fallbackProduct);

  useEffect(() => {
    if (!isSupabaseConfigured || !params.id) {
      return;
    }

    let cancelled = false;
    async function loadProduct() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", params.id)
        .maybeSingle();

      if (!cancelled && !error && data) {
        setProduct({
          id: String(data.id),
          name: String(data.name),
          price: Number(data.price),
          image: String(data.image),
          description: String(data.description),
          size: String(data.size ?? "10cm"),
          material: String(data.material ?? "PLA"),
          model_url: data.model_url ? String(data.model_url) : null,
        });
      }
    }
    loadProduct();
    return () => {
      cancelled = true;
    };
  }, [params.id]);

  const [selectedSize, setSelectedSize] = useState<(typeof SIZES)[number]>(
    SIZES[0]
  );
  const [selectedColor, setSelectedColor] =
    useState<(typeof COLORS)[number]>("White");

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Header />
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
          <div className="rounded-2xl border border-border bg-card p-10 shadow-sm">
            <h1 className="font-heading text-2xl font-bold">
              Product not found
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              The figurine you are looking for does not exist.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Back to Catalog
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const finalPrice = product.price + selectedSize.extraPrice;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Catalog</span>
        </Link>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <section
            aria-label="Interactive 3D Viewer"
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6 lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-foreground">
                <Box className="size-3.5 text-on-primary-container" />
                <span>Interactive 3D View</span>
              </span>
              <span className="text-xs text-muted-foreground">
                Drag to rotate · Scroll to zoom
              </span>
            </div>

            <div className="overflow-hidden rounded-xl bg-secondary">
              <Viewer3D
                modelUrl={product.model_url}
                color={selectedColor}
                image={product.image}
                productName={product.name}
              />
            </div>
          </section>

          <section className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-on-primary-container">
                <Star className="size-4 fill-primary text-primary" />
                <span>4.9 · Hand-finished {product.material} keepsake</span>
              </div>
              <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {product.name}
              </h1>
              <p className="font-heading text-2xl font-bold text-foreground tabular-nums">
                ${finalPrice}
              </p>
              <p className="pt-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {product.description}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-foreground">
                  Select Size
                </p>
                <span className="text-xs text-muted-foreground">
                  {selectedSize.label} ({selectedSize.dimension})
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {SIZES.map((size) => {
                  const isActive = selectedSize.label === size.label;
                  const sizePrice = product.price + size.extraPrice;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`flex flex-col items-center justify-center rounded-xl px-2 py-3 text-center transition-colors ${
                        isActive
                          ? "border-2 border-primary bg-primary-container text-on-primary-container"
                          : "border border-border bg-card text-foreground hover:border-primary"
                      }`}
                    >
                      <span className="font-heading text-base font-bold">
                        {size.label} · {size.dimension}
                      </span>
                      <span className="text-xs opacity-80 tabular-nums">
                        ${sizePrice}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-foreground">
                  Coat Color / Finish
                </p>
                <span className="text-xs text-muted-foreground">
                  {selectedColor}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {COLORS.map((color) => {
                  const isActive = selectedColor === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                        isActive
                          ? "border-2 border-primary bg-primary-container text-on-primary-container"
                          : "border border-border bg-card text-foreground hover:border-primary"
                      }`}
                    >
                      <span
                        className={`size-4 shrink-0 rounded-full border border-border ${COLOR_SWATCHES[color]}`}
                      />
                      <span>{color}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart({
                  id: product.id,
                  name: product.name,
                  price: finalPrice,
                  size: `${selectedSize.label} (${selectedSize.dimension})`,
                  color: selectedColor,
                  quantity: 1,
                });
                showToast(`Added "${product.name}" to cart`);
                router.push("/cart");
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-[15px] font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
            >
              <ShoppingBag className="size-4" />
              <span>Add to Cart — ${finalPrice}</span>
            </button>

            <ul className="flex flex-col gap-2.5 border-t border-border pt-4 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-success" />
                <span>Free 3D digital proof before printing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-success" />
                <span>Ships in 5–7 business days from our studio</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-success" />
                <span>30-day replacement guarantee</span>
              </li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
