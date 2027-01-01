import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import Script from "next/script";
import "./layers.css";
import "./globals.css";
import { Providers } from "./providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { seoDefaults } from "@/data/seo";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

// Counted only on the live site, so previews and local runs never add to the analytics.
const GTM_ID = "GTM-MF7BQSL5";
const gtm = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(seoDefaults.siteUrl),
  title: {
    default: seoDefaults.defaultTitle,
    template: seoDefaults.titleTemplate,
  },
  description: seoDefaults.defaultDescription,
  openGraph: {
    title: seoDefaults.defaultTitle,
    description: seoDefaults.defaultDescription,
    url: seoDefaults.siteUrl,
    siteName: seoDefaults.siteName,
    locale: seoDefaults.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seoDefaults.defaultTitle,
    description: seoDefaults.defaultDescription,
  },
  icons: {
    icon: [
      { url: "/images/brand/auzil-butterfly-favicon.png", media: "(prefers-color-scheme: light)" },
      { url: "/images/brand/auzil-butterfly-favicon-white.png", media: "(prefers-color-scheme: dark)" },
    ],
    // The touch icon keeps the dark mark: iOS fills transparency with black, which would hide a white one.
    apple: "/images/brand/auzil-butterfly-favicon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" className={`${geist.variable} [--font-display:var(--font-body)]`}>
      <body className="flex min-h-screen flex-col font-sans">
        {gtm && (
          <>
            <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}</Script>
            <noscript>
              <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" className="hidden" title="Google Tag Manager" />
            </noscript>
          </>
        )}
        <Providers>
          <SkipLink />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
