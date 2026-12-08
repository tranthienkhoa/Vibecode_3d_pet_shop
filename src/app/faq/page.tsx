import Link from "next/link";
import { HelpCircle } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about custom 3D pet figurine photos, sizes, eco-friendly PLA materials, shipping, and order tracking.",
  path: "/faq",
});

const FAQS = [
  {
    q: "How does a custom 3D pet figurine work?",
    a: "Upload a clear photo of your pet on our Custom Order page, pick a size (S, M, or L), and share any special details. Our studio sculpts a 3D model and sends you a digital proof before printing.",
  },
  {
    q: "What photo works best for custom orders?",
    a: "A bright, front-facing or three-quarter photo where your pet's face, ears, and coat pattern are clearly visible. Avoid blurry or heavily shadowed photos.",
  },
  {
    q: "What sizes and materials do you use?",
    a: "We offer S (8cm), M (10cm), and L (15cm) figurines printed in eco-friendly, plant-based matte PLA at 0.05mm layer precision.",
  },
  {
    q: "How long does printing and shipping take?",
    a: "Standard catalog figurines ship in 3–5 business days. Custom photo sculpts take 5–7 business days after you approve the 3D proof.",
  },
  {
    q: "Can I track my order status?",
    a: "Yes! Visit our Track Order page and enter your order code or email to see real-time updates from New to Printing to Shipped.",
  },
  {
    q: "What if my figurine arrives damaged?",
    a: "Every shipment is covered by our 30-day happiness guarantee. Send us a photo via the Contact page within 30 days and we will print and ship a free replacement.",
  },
];

export default function FaqPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-on-primary-container">
            <HelpCircle className="size-3.5" />
            <span>Help Center</span>
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Everything you need to know about our 3D printed pet figurines,
            custom sculpts, and delivery.
          </p>

          <div className="mt-8 space-y-4">
            {FAQS.map((item) => (
              <article
                key={item.q}
                className="rounded-2xl border border-border bg-background p-5"
              >
                <h2 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                  {item.q}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <p className="text-sm text-muted-foreground">
              Still have a question? We are happy to help.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
