import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, PackageSearch } from "lucide-react";
import { Header } from "@/components/Header";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Order Confirmed",
  description:
    "Thank you for your 3D Pet Shop order. View your order confirmation code and tracking link.",
  path: "/checkout/success",
  noIndex: true,
});

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderCode?: string; total?: string; email?: string }>;
}) {
  const params = await searchParams;
  const orderCode = params.orderCode || "PET-CONFIRMED";
  const total = params.total || "0";
  const email = params.email?.trim() || "";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto flex w-full max-w-2xl flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto mb-5 inline-flex size-16 items-center justify-center rounded-2xl bg-success-container text-on-success-container">
            <CheckCircle2 className="size-8" />
          </div>

          <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Order Confirmed!
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Thank you for your order. Your custom 3D pet figurines are queued for
            our studio.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-border bg-secondary p-5 text-left sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Order Code
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-foreground tabular-nums">
                {orderCode}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Total Paid
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-foreground tabular-nums">
                ${total}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary/60 px-4 py-3 text-xs text-muted-foreground sm:text-sm">
            <Mail className="size-4 shrink-0 text-primary" />
            <span>
              {email
                ? `A confirmation email will be sent to ${email}.`
                : "A confirmation email will be sent to your email address if provided at checkout."}
            </span>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={`/track?q=${encodeURIComponent(orderCode)}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-[15px] font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
            >
              <PackageSearch className="size-4" />
              <span>Track Order</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-[15px] font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              <span>Back to Shop</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
