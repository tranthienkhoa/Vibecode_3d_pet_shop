import Link from "next/link";
import { PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Shipping Information",
  description:
    "Production timelines, protective packaging, and delivery details for 3D Pet Shop figurines.",
  path: "/shipping",
});

export default function ShippingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-on-primary-container">
            <Truck className="size-3.5" />
            <span>Delivery & Fulfilment</span>
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Shipping Information
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Every 3D Pet Shop figurine is printed to order and packed in a
            custom-fitted cushioned keepsake box.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-background p-5">
              <PackageCheck className="size-6 text-primary" />
              <h2 className="mt-3 font-heading text-base font-semibold">
                Studio Processing
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                3–5 business days for catalog items; 5–7 business days for
                custom photo sculpts.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-background p-5">
              <Truck className="size-6 text-primary" />
              <h2 className="mt-3 font-heading text-base font-semibold">
                Transit Times
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Domestic US delivery takes 3–5 business days. International
                orders arrive in 7–14 business days.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-background p-5">
              <ShieldCheck className="size-6 text-primary" />
              <h2 className="mt-3 font-heading text-base font-semibold">
                Insured Packaging
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                All parcels include tracking and full protection against transit
                damage.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-4 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
            <h2 className="font-heading text-lg font-semibold text-foreground">
              Order Tracking
            </h2>
            <p>
              Once your figurine moves to the Shipped stage, you can check its
              status anytime on our{" "}
              <Link
                href="/track"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Track Order
              </Link>{" "}
              page using your order code or email address.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
