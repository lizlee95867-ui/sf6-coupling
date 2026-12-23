import React from "react";
import "./globals.css";

import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { QuoteCartProvider } from "@/components/catalog/quote-cart-context";
import { ResizeObserverErrorHandler } from "@/components/utils/resize-observer-error-handler";
import { ImageHoverTitle } from "@/components/utils/image-hover-title";
import { JsonLd } from "@/components/seo/json-ld";
import { buildGlobalGraph } from "@/lib/structured-data";
import { siteConfig } from "@/site.config";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "SF6 Couplings | GIS Fittings",
    template: "%s | " + siteConfig.site_name,
  },
  icons: {
    icon: [{ url: "/front-icon.png", type: "image/png" }],
    shortcut: "/front-icon.png",
    apple: "/front-icon.png",
  },
  description: siteConfig.site_description,
  keywords: [
    "SF6 couplings",
    "DILO compatible couplings",
    "DN8 coupling",
    "DN20 coupling",
    "GIS switchgear adapters",
    "CGA 590 SF6 bottle adapter",
    "SF6 ball valve",
    "SF6 soldering union",
  ],
  authors: [{ name: siteConfig.brand.legalName }],
  metadataBase: new URL(siteConfig.site_domain),
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <JsonLd id="global-site-schema" data={buildGlobalGraph()} />
      </head>
      <body className="flex min-h-screen flex-col bg-white font-sans text-gray-900 antialiased">
        <ResizeObserverErrorHandler />
        <ImageHoverTitle />
        <QuoteCartProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-slate-900 focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Nav />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </QuoteCartProvider>
      </body>
    </html>
  );
}
