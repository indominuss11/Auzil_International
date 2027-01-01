import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// Content-Security-Policy: kept as narrow as practical while allowing
// Next.js runtime, self-hosted fonts/images, Resend (server-side only,
// so no browser CSP entry required) and Cloudflare Turnstile.
const csp = [
  "default-src 'self'",
  // Next.js needs 'unsafe-inline' for the tiny inline hydration script it
  // emits. 'unsafe-eval' is required ONLY in development — Next's Hot
  // Module Replacement / React Refresh runtime uses eval() to apply
  // updates without a full reload, and without this the dev bundle throws
  // a CSP EvalError that silently breaks client component interactivity
  // (state, onClick, etc.) while plain <Link> navigation still works.
  // Production builds don't need eval, so it's excluded there.
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"} https://challenges.cloudflare.com https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self' data:",
  "connect-src 'self' https://challenges.cloudflare.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  "frame-src 'self' https://challenges.cloudflare.com https://www.googletagmanager.com",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  ...(isProd
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The site is now one page. Old routes land on the closest section.
    return [
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/request-a-quote", destination: "/#contact", permanent: true },
      { source: "/products", destination: "/#products", permanent: true },
      { source: "/about", destination: "/#experience", permanent: true },
      { source: "/:path(manufacturing|services|industries|gallery|catalogues)", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/((?!hairline/).*)", headers: securityHeaders },
      // The Hairline figure is embedded in the home page, so only this path may be framed, and only by our own site.
      {
        source: "/hairline/:path*",
        headers: securityHeaders.map((h) =>
          h.key === "X-Frame-Options" ? { ...h, value: "SAMEORIGIN" }
          : h.key === "Content-Security-Policy" ? { ...h, value: csp.replace("frame-ancestors 'none'", "frame-ancestors 'self'") }
          : h),
      },
    ];
  },
};

export default nextConfig;
