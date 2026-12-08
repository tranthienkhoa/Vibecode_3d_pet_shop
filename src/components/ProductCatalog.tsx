"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { siteConfig } from "@/config/site";
import type { Product } from "@/data/products";

type CategoryFilter = (typeof siteConfig.categories)[number];
type PriceFilter = "all" | "under35" | "35to45" | "over45";
type SortOption = "default" | "price-asc" | "price-desc" | "name-asc";

function getProductCategory(product: Product): "Dog" | "Cat" | "Other" {
  const text = `${product.name} ${product.description}`.toLowerCase();
  if (
    /dog|retriever|bulldog|frenchie|corgi|husky|shiba|dachshund|beagle|pug|aussie|shepherd/.test(
      text
    )
  ) {
    return "Dog";
  }
  if (/cat|kitten|persian|maine coon|siamese|calico|tuxedo/.test(text)) {
    return "Cat";
  }
  return "Other";
}

export function ProductCatalog({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [priceRange, setPriceRange] = useState<PriceFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = products.filter((product) => {
      if (query && !product.name.toLowerCase().includes(query)) {
        return false;
      }
      if (category !== "All" && getProductCategory(product) !== category) {
        return false;
      }
      if (priceRange === "under35" && product.price >= 35) {
        return false;
      }
      if (
        priceRange === "35to45" &&
        (product.price < 35 || product.price > 45)
      ) {
        return false;
      }
      if (priceRange === "over45" && product.price <= 45) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }, [products, search, category, priceRange, sortBy]);

  const hasActiveFilters =
    search.trim() !== "" ||
    category !== "All" ||
    priceRange !== "all" ||
    sortBy !== "default";

  function clearFilters() {
    setSearch("");
    setCategory("All");
    setPriceRange("all");
    setSortBy("default");
  }

  return (
    <section
      id="shop"
      className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-20"
    >
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {siteConfig.catalogTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            {siteConfig.catalogSubtitle}
          </p>
        </div>
        <p className="text-sm font-semibold text-muted-foreground tabular-nums">
          Showing {filteredProducts.length} of {products.length} figurines
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search figurines (e.g. Corgi, Cat, Husky)..."
              aria-label="Search figurines by name"
              className="w-full rounded-xl border border-border bg-background py-2.5 pr-4 pl-10 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary-container"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceFilter)}
              aria-label="Filter by price"
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
            >
              <option value="all">All Prices</option>
              <option value="under35">
                Under {siteConfig.currency.symbol}35
              </option>
              <option value="35to45">
                {siteConfig.currency.symbol}35 – {siteConfig.currency.symbol}45
              </option>
              <option value="over45">
                Over {siteConfig.currency.symbol}45
              </option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort figurines"
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A–Z</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {siteConfig.categories.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "bg-secondary text-muted-foreground hover:bg-surface-container hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-3.5" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
          <p className="font-heading text-lg font-semibold text-foreground">
            No figurines match your filters
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing your search or choosing another category or price range.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
