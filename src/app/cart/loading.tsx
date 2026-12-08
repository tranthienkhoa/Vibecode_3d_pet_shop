import { Header } from "@/components/Header";

export default function CartLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        <div className="mb-8 h-9 w-56 animate-pulse rounded-xl bg-card" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl border border-border bg-card"
              />
            ))}
          </div>
          <div className="h-64 animate-pulse rounded-2xl border border-border bg-card" />
        </div>
      </main>
    </div>
  );
}
