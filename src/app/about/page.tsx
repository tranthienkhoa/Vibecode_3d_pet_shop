import Link from "next/link";
import { Heart, Layers, PawPrint, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn how 3D Pet Shop transforms cherished pet photos into precision 3D printed PLA figurines.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-on-primary-container">
            <PawPrint className="size-3.5" />
            <span>Our Story</span>
          </span>

          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Turning Cherished Pet Photos into 3D Keepsakes
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            3D Pet Shop started with a simple idea: every pet deserves a
            lasting, tactile keepsake that captures their unique personality.
            From playful Corgis to sleepy Persian cats, we combine AI-assisted
            3D sculpting with fine-layer eco-friendly PLA printing and careful
            hand-finishing.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-background p-5">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                <Sparkles className="size-5" />
              </span>
              <h2 className="mt-3 font-heading text-base font-semibold">
                Digital Sculpt Proof
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                For every custom photo order, we send a 3D preview for your
                approval before a single layer is printed.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background p-5">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                <Layers className="size-5" />
              </span>
              <h2 className="mt-3 font-heading text-base font-semibold">
                0.05mm Precision PLA
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Printed with plant-based matte PLA for smooth satin contours,
                durable weight, and crisp detail.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background p-5">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                <Heart className="size-5" />
              </span>
              <h2 className="mt-3 font-heading text-base font-semibold">
                Made for Pet Lovers
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Whether celebrating a birthday or remembering a lifelong friend,
                each figurine is packed in a cushioned keepsake box.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
            <Link
              href="/#shop"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
            >
              Browse Figurines
            </Link>
            <Link
              href="/custom"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Order Custom Sculpt
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
