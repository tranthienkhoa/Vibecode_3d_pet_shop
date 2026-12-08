import { FileText } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms and conditions for ordering catalog and custom 3D printed pet figurines from 3D Pet Shop.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-on-primary-container">
            <FileText className="size-3.5" />
            <span>Legal</span>
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            Last updated: December 2026
          </p>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or purchasing from 3D Pet Shop, you agree to these
                Terms of Service and all applicable laws.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                2. Custom Orders & Photos
              </h2>
              <p>
                You confirm that you own or have permission to use any pet
                photos uploaded for custom 3D sculpts. Minor variations in matte
                PLA finish and hand-detailing are natural characteristics of 3D
                printed keepsakes.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                3. Pricing & Payment
              </h2>
              <p>
                All prices are listed in USD. We reserve the right to update
                catalog pricing or discontinue items at any time prior to order
                confirmation.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                4. Limitation of Liability
              </h2>
              <p>
                3D Pet Shop figurines are decorative keepsakes and are not
                intended as toys for young children or pets. Our liability for
                any order is limited to the purchase price paid for that order.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
