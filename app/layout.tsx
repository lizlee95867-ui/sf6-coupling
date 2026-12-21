import React from "react";
import "./globals.css";

import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { ResizeObserverErrorHandler } from "@/components/utils/resize-observer-error-handler";
import { ImageHoverTitle } from "@/components/utils/image-hover-title";
import { JsonLd } from "@/components/seo/json-ld";
import { buildGlobalGraph } from "@/lib/structured-data";

import { siteConfig } from "@/site.config";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "SF6 Solutions | Engineering Applications & SF6 Gas Management",
    template: "%s | " + siteConfig.site_name,
  },
  icons: {
    icon: [
      { url: "/front-icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/front-icon.png",
  },
  description: siteConfig.site_description,
  keywords: ["SF6 gas", "SF6 equipment", "SF6 leak detector", "SF6 gas analyzer", "SF6 gas handling", "SF6 regeneration", "SF6 gas management"],
  authors: [{ name: siteConfig.brand.legalName }],
  metadataBase: new URL(siteConfig.site_domain),
  openGraph: {
    type: "website",
    title: siteConfig.site_name,
    description: siteConfig.site_description,
    siteName: siteConfig.site_name,
    images: [{
      url: "/opengraph-image.jpeg",
      width: 1200,
      height: 630,
      alt: siteConfig.site_name,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.site_name,
    description: siteConfig.site_description,
    images: ["/twitter-image.jpeg"],
  },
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
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(typeof window==="undefined"||window.__roGuardInstalled)return;window.__roGuardInstalled=true;var isRO=function(m){return typeof m==="string"&&(m.indexOf("ResizeObserver loop")!==-1);};window.addEventListener("error",function(e){var msg=(e&&e.message)||(e&&e.error&&e.error.message)||"";if(isRO(msg)){e.stopImmediatePropagation();e.preventDefault();}},true);window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;var msg=typeof r==="string"?r:(r&&r.message)||"";if(isRO(msg)){e.stopImmediatePropagation();e.preventDefault();}},true);var RO=window.ResizeObserver;if(RO&&!RO.__patched){var PatchedRO=function(cb){return new RO(function(entries,obs){window.requestAnimationFrame(function(){cb(entries,obs);});});};PatchedRO.prototype=RO.prototype;PatchedRO.__patched=true;window.ResizeObserver=PatchedRO;}})();`,
          }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <ResizeObserverErrorHandler />
        <ImageHoverTitle />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-slate-900 focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
