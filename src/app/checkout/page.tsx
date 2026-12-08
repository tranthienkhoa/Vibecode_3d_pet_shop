"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CreditCard, Lock, Mail, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCart();
  const [customerEmail, setCustomerEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const total = getTotal();

  async function handleCheckout() {
    setLoading(true);
    setStatusMessage(null);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          customerEmail: customerEmail.trim() || undefined,
        }),
      });

      const data = (await response.json()) as {
        url?: string;
        redirectUrl?: string;
        simulated?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setErrorMessage(data.error ?? "Checkout failed.");
        return;
      }

      if (data.url) {
        clearCart();
        window.location.href = data.url;
        return;
      }

      if (data.redirectUrl) {
        clearCart();
        router.push(data.redirectUrl);
        return;
      }

      if (data.simulated && data.message) {
        setStatusMessage(data.message);
      }
    } catch {
      setErrorMessage("Network error while starting checkout.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Checkout (Stripe Test Mode)
          </h1>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            <span>Back to Cart</span>
          </Link>
        </div>

        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-primary/25 bg-warning-container p-4 text-sm text-on-warning-container">
          <CreditCard className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-semibold">Stripe Test Card Instructions</p>
            <p className="mt-1 leading-relaxed">
              No real payment is processed. Use test card{" "}
              <code className="rounded-md bg-card/80 px-1.5 py-0.5 font-mono font-semibold text-foreground tabular-nums">
                4242 4242 4242 4242
              </code>
              , any future expiration date (e.g.{" "}
              <code className="rounded-md bg-card/80 px-1.5 py-0.5 font-mono font-semibold text-foreground">
                12/30
              </code>
              ), and any 3-digit CVC (e.g.{" "}
              <code className="rounded-md bg-card/80 px-1.5 py-0.5 font-mono font-semibold text-foreground">
                123
              </code>
              ).
            </p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
            <p className="font-heading text-lg font-semibold text-foreground">
              Your cart is empty.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
            >
              Back to Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-2">
              <h2 className="font-heading text-xl font-bold text-foreground">
                Order Summary
              </h2>
              <ul className="mt-4 divide-y divide-border text-sm">
                {items.map((item) => (
                  <li
                    key={`${item.id}-${item.size}-${item.color}`}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="font-semibold text-foreground">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.size} · {item.color} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="font-heading text-base font-semibold text-foreground tabular-nums">
                      ${item.price * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <span className="font-heading text-lg font-semibold text-foreground">
                  Total Due
                </span>
                <span className="font-heading text-2xl font-bold text-foreground tabular-nums">
                  ${total}
                </span>
              </div>
            </section>

            <aside className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-lg font-bold text-foreground">
                  Payment
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <Lock className="size-3.5 text-success" />
                  <span>Stripe Test</span>
                </span>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="customer-email"
                  className="block text-sm font-semibold text-foreground"
                >
                  Email (for order confirmation & tracking)
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="customer-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-border bg-background py-2.5 pr-4 pl-10 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary-container"
                  />
                </div>
              </div>

              {statusMessage && (
                <div className="rounded-xl bg-success-container p-4 text-sm font-medium text-on-success-container">
                  {statusMessage}
                </div>
              )}

              {errorMessage && (
                <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive">
                  {errorMessage}
                </div>
              )}

              <button
                type="button"
                disabled={loading}
                onClick={handleCheckout}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-[15px] font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover disabled:opacity-60"
              >
                <Lock className="size-4" />
                <span>{loading ? "Starting Checkout..." : "Checkout"}</span>
              </button>

              <Link
                href="/cart"
                className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Back to Cart
              </Link>

              <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 text-success" />
                <span>30-day happiness guarantee</span>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
