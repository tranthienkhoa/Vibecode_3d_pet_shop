import Link from "next/link";
import { Mail, PawPrint } from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";
import { siteConfig } from "@/config/site";

const SHOP_LINKS = [
  { href: "/#shop", label: "All Figurines" },
  { href: "/custom", label: "Custom Photo Order" },
  { href: "/cart", label: "Shopping Cart" },
  { href: "/track", label: "Track Order" },
];

const SUPPORT_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/shipping", label: "Shipping Info" },
  { href: "/returns", label: "Returns & Refunds" },
];

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <PawPrint className="size-4" />
            </span>
            <span className="font-heading text-lg font-bold text-foreground">
              {siteConfig.siteName}
            </span>
          </Link>
          <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
            {siteConfig.footerTagline}
          </p>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            <Mail className="size-4 text-primary" />
            <span>{siteConfig.contactEmail}</span>
          </a>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {siteConfig.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-heading text-sm font-semibold text-foreground">
            Shop
          </h3>
          {SHOP_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-heading text-sm font-semibold text-foreground">
            Support & Info
          </h3>
          {SUPPORT_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-heading text-sm font-semibold text-foreground">
            Legal & Promise
          </h3>
          {LEGAL_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <p className="pt-2 text-xs leading-relaxed text-muted-foreground">
            {siteConfig.footerPromise}
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-border bg-background/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {siteConfig.siteName}. All rights
            reserved.
          </p>
          <p>{siteConfig.footerBottomNote}</p>
        </div>
      </div>
    </footer>
  );
}
