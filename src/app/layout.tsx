import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { siteConfig } from "@/config/site";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Custom 3D Printed Pet Figurines`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Custom 3D Printed Pet Figurines`,
    description: DEFAULT_DESCRIPTION,
    url: "/",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: `${SITE_NAME} custom 3D printed pet figurines`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Custom 3D Printed Pet Figurines`,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeStyle = {
    "--background": siteConfig.colors.background,
    "--foreground": siteConfig.colors.foreground,
    "--card": siteConfig.colors.card,
    "--card-foreground": siteConfig.colors.foreground,
    "--popover": siteConfig.colors.card,
    "--popover-foreground": siteConfig.colors.foreground,
    "--primary": siteConfig.colors.primary,
    "--primary-hover": siteConfig.colors.primaryHover,
    "--primary-foreground": siteConfig.colors.primaryForeground,
    "--primary-container": siteConfig.colors.primaryContainer,
    "--on-primary-container": siteConfig.colors.onPrimaryContainer,
    "--secondary": siteConfig.colors.secondary,
    "--secondary-foreground": siteConfig.colors.foreground,
    "--muted": siteConfig.colors.secondary,
    "--muted-foreground": siteConfig.colors.mutedForeground,
    "--border": siteConfig.colors.border,
    "--input": siteConfig.colors.border,
    "--ring": siteConfig.colors.primary,
    "--sage": siteConfig.colors.sage,
    "--site-font-heading": siteConfig.fonts.heading,
    "--site-font-body": siteConfig.fonts.body,
  } as CSSProperties;

  return (
    <html lang="en" style={themeStyle}>
      <body className="antialiased">
        <GoogleAnalytics />
        <ToastProvider>
          <CartProvider>{children}</CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
