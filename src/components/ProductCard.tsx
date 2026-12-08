import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-md">
      <div className="p-4 pb-0">
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-secondary">
          <Image
            src={product.image}
            alt={product.name}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-heading text-lg font-semibold leading-snug text-foreground">
              {product.name}
            </h3>
            <span className="shrink-0 font-heading text-lg font-bold text-foreground tabular-nums">
              {siteConfig.currency.symbol}
              {product.price}
            </span>
          </div>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
          <div className="pt-0.5">
            <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {product.size} · {product.material}
            </span>
          </div>
        </div>

        <Link
          href={`/products/${product.id}`}
          className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3 text-[15px] font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-primary-hover"
        >
          View
        </Link>
      </div>
    </article>
  );
}
