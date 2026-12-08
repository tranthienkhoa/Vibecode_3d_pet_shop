"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Package, Printer, Search, Truck } from "lucide-react";

interface TrackedOrderItem {
  id: string;
  name: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
}

interface TrackedOrder {
  id: string;
  order_code: string;
  customer_email: string | null;
  items: TrackedOrderItem[];
  total: number;
  status: string;
  created_at: string;
}

const STEPS = ["New", "Printing", "Shipped"] as const;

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

export function TrackOrderClient({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [orders, setOrders] = useState<TrackedOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function lookupOrder(searchValue: string) {
    const trimmed = searchValue.trim();
    if (!trimmed) {
      setError("Please enter an order code (e.g. PET-XXXXXX) or email.");
      return;
    }

    setLoading(true);
    setError(null);
    setSearched(true);
    try {
      const res = await fetch(
        `/api/orders/track?q=${encodeURIComponent(trimmed)}`
      );
      const data = (await res.json()) as {
        orders?: TrackedOrder[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error ?? "Could not look up order.");
        setOrders([]);
        return;
      }
      setOrders(data.orders ?? []);
    } catch {
      setError("Network error while looking up order.");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initialQuery.trim()) {
      lookupOrder(initialQuery);
    }
  }, [initialQuery]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    lookupOrder(query);
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:p-6"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Order Code (e.g. PET-4F9A2C) or Email..."
            aria-label="Order code or email"
            className="w-full rounded-xl border border-border bg-background py-3 pr-4 pl-10 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary-container"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover disabled:opacity-60"
        >
          <Package className="size-4" />
          <span>{loading ? "Searching..." : "Track Order"}</span>
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive"
        >
          {error}
        </div>
      )}

      {searched && !loading && !error && orders.length === 0 && (
        <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
          <p className="font-heading text-lg font-semibold text-foreground">
            No orders found
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Double-check your order code or email address, or browse our shop.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Back to Shop
          </Link>
        </div>
      )}

      {orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order) => {
            const currentIdx = Math.max(
              0,
              STEPS.indexOf(order.status as (typeof STEPS)[number])
            );
            return (
              <article
                key={order.id}
                className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-heading text-xl font-bold text-foreground tabular-nums">
                        {order.order_code}
                      </h2>
                      <span
                        className={`rounded-full px-3 py-0.5 text-xs font-semibold ${getStatusBadgeClass(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Placed on{" "}
                      {new Date(order.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                      {order.customer_email ? ` · ${order.customer_email}` : ""}
                    </p>
                  </div>
                  <p className="font-heading text-2xl font-bold text-foreground tabular-nums">
                    ${order.total}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {STEPS.map((step, idx) => {
                    const reached = idx <= currentIdx;
                    const Icon =
                      step === "Shipped"
                        ? Truck
                        : step === "Printing"
                          ? Printer
                          : CheckCircle2;
                    return (
                      <div
                        key={step}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                          reached
                            ? "border-primary bg-primary-container text-on-primary-container"
                            : "border-border bg-secondary text-muted-foreground"
                        }`}
                      >
                        <Icon className="size-4 shrink-0" />
                        <span>{step}</span>
                      </div>
                    );
                  })}
                </div>

                {Array.isArray(order.items) && order.items.length > 0 && (
                  <ul className="divide-y divide-border text-sm">
                    {order.items.map((item, idx) => (
                      <li
                        key={`${item.id}-${idx}`}
                        className="flex items-center justify-between py-2.5"
                      >
                        <span className="text-foreground">
                          {item.name} ({item.size}, {item.color}) ×{" "}
                          {item.quantity}
                        </span>
                        <span className="font-semibold text-foreground tabular-nums">
                          ${item.price * item.quantity}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
