import { Header } from "@/components/Header";

export default function ProductDetailLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        <div className="mb-6 h-5 w-48 animate-pulse rounded-lg bg-card" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="h-[420px] animate-pulse rounded-2xl border border-border bg-card lg:col-span-7" />
          <div className="h-[420px] animate-pulse rounded-2xl border border-border bg-card lg:col-span-5" />
        </div>
      </main>
    </div>
  );
}
