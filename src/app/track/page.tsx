import { Header } from "@/components/Header";
import { TrackOrderClient } from "@/components/TrackOrderClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Track Your Order",
  description:
    "Check the real-time status of your 3D Pet Shop order using your order code or email address.",
  path: "/track",
});

export default async function TrackOrderPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const initialQuery = params.q ?? "";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        <div className="mb-8 space-y-2">
          <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Track Your Order
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Enter your order code or email address to check your figurine
            production status (New, Printing, or Shipped).
          </p>
        </div>

        <TrackOrderClient initialQuery={initialQuery} />
      </main>
    </div>
  );
}
