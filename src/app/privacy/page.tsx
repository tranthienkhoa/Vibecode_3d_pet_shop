import { Shield } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How 3D Pet Shop handles your pet photos, order information, and newsletter preferences.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-on-primary-container">
            <Shield className="size-3.5" />
            <span>Legal</span>
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            Last updated: December 2026
          </p>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                1. Information We Collect
              </h2>
              <p>
                When you place an order, submit a custom pet photo request, or
                contact us, we collect only the information needed to fulfill
                your order—such as your name, email address, order items, and
                uploaded pet photos.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                2. How We Use Your Data
              </h2>
              <p>
                Your details are used strictly to sculpt, print, and ship your
                figurines, provide order tracking updates, and respond to
                support inquiries. We never sell or rent your personal
                information to third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                3. Payments & Security
              </h2>
              <p>
                Card payments are processed securely through Stripe. 3D Pet Shop
                does not store your full credit card number or CVC on our
                servers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                4. Your Rights
              </h2>
              <p>
                You may request access to or deletion of your order history and
                uploaded pet photos at any time by emailing{" "}
                <a
                  href="mailto:hello@3dpetshop.com"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  hello@3dpetshop.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
