import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/** Tells next-intl where the per-request language settings live (see i18n/request.ts). */
const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // Do not advertise the framework in every response.
  poweredByHeader: false,
  images: {
    // Optimised files are cached for 30 days (the default is 4 hours, which made the server re-encode images far too
    // often). Keep every image under /public with a NEW file name when its content changes.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    formats: ["image/webp"],
    // Fewer, sensible widths: each one is a separate file to generate and cache. Sources are at most 1920 px wide.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [70, 75],
  },
  async headers() {
    // Safe baseline: stops the site being framed (the demo form could be clickjacked), content-type sniffing and
    // referrer leakage, switches off sensors we never use, and asks browsers to keep to HTTPS. A full script/style
    // Content-Security-Policy needs per-request nonces with this setup; add it as a separate, tested change.
    // Files served straight from /public (not through the image optimiser) otherwise get "max-age=0", so every visit
    // re-checks them. A week of caching, then serve stale while refreshing, is safe because they change rarely.
    const longCache = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }];
    return [
      { source: "/images/:path*", headers: longCache },
      { source: "/audio/:path*", headers: longCache },
      { source: "/videos/:path*", headers: longCache },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        // The landing page lives at the site root; /erp was its old address.
        source: "/erp",
        destination: "/",
        permanent: true,
      },
      {
        // Renamed from "IT Services & Project ERP".
        source: "/products/it-services-project-erp",
        destination: "/products/work-delivery-management",
        permanent: true,
      },
      {
        // Legacy address of the Manufacturing ERP page (it used to be a copy of another vendor's page). Redirects run before the
        // language proxy, so each language prefix needs its own rule to keep the visitor in their language.
        source: "/cloud-erp-software/manufacturing-management",
        destination: "/products/manufacturing-erp",
        permanent: true,
      },
      {
        source: "/:locale(fr|de)/cloud-erp-software/manufacturing-management",
        destination: "/:locale/products/manufacturing-erp",
        permanent: true,
      },
      // Precision and Rubber moved from Solutions to under Manufacturing ERP (see ERP_SUB_PAGES in _data/industries.ts).
      ...[
        ["precision-cnc-machining", "precision-components"],
        ["rubber-polymer-moulding", "rubber-manufacturing"],
      ].flatMap(([from, to]) => [
        { source: `/solutions/${from}`, destination: `/products/manufacturing-erp/${to}`, permanent: true },
        { source: `/:locale(fr|de)/solutions/${from}`, destination: `/:locale/products/manufacturing-erp/${to}`, permanent: true },
      ]),
      {
        // Automotive & Heavy Industrial became Industrial Machinery & Equipment (solutions restructure).
        source: "/solutions/automotive-heavy-industrial",
        destination: "/solutions/industrial-machinery-equipment",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
