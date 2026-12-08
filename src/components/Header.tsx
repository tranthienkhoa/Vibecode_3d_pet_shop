"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, Menu, PawPrint, ShoppingBag, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/CartContext";

export function Header() {
  const { getItemCount } = useCart();
  const itemCount = getItemCount();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home", active: pathname === "/" },
    { href: "/#shop", label: "Shop", active: pathname?.startsWith("/products") },
    {
      href: "/custom",
      label: "Custom Order",
      active: pathname === "/custom",
    },
    {
      href: "/track",
      label: "Track Order",
      active: pathname === "/track",
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
            <PawPrint className="size-5" />
          </span>
          <span className="font-heading text-lg font-bold tracking-tight text-foreground">
            {siteConfig.siteName}
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.active
                  ? "border-b-2 border-primary pb-0.5 text-[15px] font-semibold text-accent-foreground transition-colors"
                  : "text-[15px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/custom"
            className="hidden items-center justify-center gap-1.5 rounded-xl bg-secondary px-4 py-2.5 text-[13px] font-semibold text-foreground transition-colors hover:bg-surface-container sm:inline-flex"
          >
            <Camera className="size-4" />
            <span>Custom Pet</span>
          </Link>

          <Link
            href="/cart"
            aria-label={`Shopping cart${itemCount > 0 ? ` with ${itemCount} items` : ""}`}
            className={`relative inline-flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-[13px] font-semibold transition-colors ${
              pathname === "/cart"
                ? "border-primary bg-primary-container text-on-primary-container"
                : "border-border bg-card text-foreground hover:bg-secondary"
            }`}
          >
            <ShoppingBag className="size-4" />
            <span className="hidden sm:inline">Cart</span>
            {itemCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground tabular-nums">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-secondary md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-card px-4 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  link.active
                    ? "bg-primary-container text-on-primary-container"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
