import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Returns & 30-Day Guarantee",
  description:
    "Read our 30-day happiness guarantee, replacement policy for damaged figurines, and return guidelines.",
  path: "/returns",
});

export default function ReturnsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-on-primary-container">
            <RotateCcw className="size-3.5" />
            <span>30-Day Guarantee</span>
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Returns & Refunds Policy
          </h1>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                1. 30-Day Happiness Guarantee
              </h2>
              <p>
                For standard catalog figurines, you may request a return or
                exchange within 30 days of delivery as long as the figurine is
                unused and in its original keepsake box.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                2. Damaged or Defective Items
              </h2>
              <p>
                If your figurine arrives chipped, broken, or with a printing
                defect, contact us within 30 days with a photo of the item and
                packaging. We will reprint and ship a replacement at no cost.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                3. Custom Photo Orders
              </h2>
              <p>
                Because custom figurines are sculpted uniquely from your pet
                photo, they are non-refundable once you approve the 3D digital
                proof and printing begins—unless the final print arrives damaged
                or differs from the approved proof.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                4. How to Start a Return
              </h2>
              <p>
                Reach out via our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Contact page
                </Link>{" "}
                with your order code and reason for return. Approved refunds are
                processed back to your original payment method within 5–7
                business days.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
