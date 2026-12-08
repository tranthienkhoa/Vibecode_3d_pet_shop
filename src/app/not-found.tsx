import Link from "next/link";
import { ArrowLeft, PawPrint } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <div className="w-full rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-12">
          <div className="mx-auto inline-flex size-16 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container">
            <PawPrint className="size-8" />
          </div>

          <p className="mt-5 font-heading text-sm font-bold tracking-widest text-primary uppercase">
            404 Error
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Looks like this puppy wandered off! The page you are looking for
            does not exist or may have been moved.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
            >
              <ArrowLeft className="size-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/#shop"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Browse Shop
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
