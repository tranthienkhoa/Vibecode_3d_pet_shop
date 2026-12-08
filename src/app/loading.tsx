import { Header } from "@/components/Header";

export default function HomeLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6">
        <div className="h-72 w-full animate-pulse rounded-3xl bg-card sm:h-80" />

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-2xl border border-border bg-card"
            />
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-96 animate-pulse rounded-2xl border border-border bg-card"
            />
          ))}
        </div>
      </main>
    </div>
  );
}
