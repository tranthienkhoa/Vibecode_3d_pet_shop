"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, getTotal, hydrated } =
    useCart();
  const { showToast } = useToast();
  const total = getTotal();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Your Shopping Cart
          </h1>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {!hydrated ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-2xl border border-border bg-card"
                />
              ))}
            </div>
            <div className="h-64 animate-pulse rounded-2xl border border-border bg-card" />
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-sm sm:p-14">
            <div className="mx-auto mb-4 inline-flex size-14 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container">
              <ShoppingBag className="size-7" />
            </div>
            <p className="font-heading text-xl font-semibold text-foreground">
              Your cart is empty
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Explore our signature pet figurines or order a custom sculpt.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3.5 text-[15px] font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
            >
              Browse Figurines
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
            <section
              aria-label="Cart items"
              className="flex flex-col gap-4 lg:col-span-2"
            >
              {items.map((item) => (
                <article
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <h2 className="font-heading text-lg font-semibold text-foreground">
                      {item.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Size: {item.size} · Color: {item.color}
                    </p>
                    <p className="text-sm font-semibold text-foreground tabular-nums">
                      ${item.price} each
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="inline-flex items-center rounded-xl border border-border bg-background p-1">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.color,
                            item.quantity - 1
                          )
                        }
                        className="inline-flex size-8 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.color,
                            item.quantity + 1
                          )
                        }
                        className="inline-flex size-8 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>

                    <p className="min-w-[64px] text-right font-heading text-lg font-bold text-foreground tabular-nums">
                      ${item.price * item.quantity}
                    </p>

                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => {
                        removeFromCart(item.id, item.size, item.color);
                        showToast(`Removed "${item.name}" from cart`);
                      }}
                      className="inline-flex size-9 items-center justify-center rounded-xl text-destructive transition-colors hover:bg-destructive/10"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <aside
              aria-label="Order Summary"
              className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
            >
              <h2 className="font-heading text-xl font-bold text-foreground">
                Order Summary
              </h2>

              <div className="flex flex-col gap-2.5 border-b border-border pb-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground tabular-nums">
                    ${total}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold text-success">Free</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-heading text-lg font-semibold text-foreground">
                  Order Total
                </span>
                <span className="font-heading text-2xl font-bold text-foreground tabular-nums">
                  ${total}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                <Link
                  href="/checkout"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-[15px] font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  Continue Shopping
                </Link>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Lock className="size-3.5 text-success" />
                <span>Secure checkout · 30-day guarantee</span>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
