import type { NextConfig } from "next";
import { indexingAllowed } from "./src/lib/indexing";
const publicIndexing=indexingAllowed(process.env);

const nextConfig: NextConfig = {
  // Netlify's deployment context is build-time data, not a guaranteed function env.
  // This non-secret constant is compiled by Next; credentials remain runtime-only.
  env: {
    SITE_INDEXING_BUILD_APPROVED:publicIndexing?'true':'false',
    CMS_PRODUCTION_BUILD:
      process.env.NETLIFY === "true" && process.env.CONTEXT === "production"
        ? "true"
        : "false",
    CONTACT_PRODUCTION_BUILD:
      process.env.NETLIFY === "true" && process.env.CONTEXT === "production"
        ? "true"
        : "false",
  },
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  devIndicators: false,
  // Local evidence/mock stores and unapproved source bodies are never deployed.
  // Hosted publication uses Supabase; the authenticated draft viewer is local-only.
  outputFileTracingExcludes: {
    '/*': ['./verification/**/*','./content/articles.json','./content/editorial/**/*','./content/monthly-blog/**/*'],
  },
  allowedDevOrigins: ['127.0.0.1'],
  // Keep WebP's lower encoding cost; Netlify also negotiates formats via Image CDN.
  images: { formats: ["image/webp"], minimumCacheTTL: 86400 },
  experimental: {
    globalNotFound: true,
    // Deliver first-paint styles with HTML instead of a mobile render-blocking waterfall.
    inlineCss: true,
  },
  turbopack: { root: process.cwd() },
  async redirects() {
    const routes: Record<string, string> = {
      "field-services": "services/onsite-it-field-engineering",
      vendors: "industries/international-it-vendors",
      "korea-it-desk": "services/desktop-euc-support",
      decommissioning: "services/it-asset-lifecycle",
      "gpu-data-center-deployment": "services/server-data-center",
      "ai-engineering": "technology-expertise",
      work: "projects",
      "work/catalyst-9300-stack-seoul": "projects",
      "work/server-decommission-gyeonggi": "projects",
      "work/cable-connectivity-seoul-office": "projects",
    };
    return Object.entries(routes).flatMap(([from, to]) =>
      ["", "/ko"].map((prefix) => ({
        source: `${prefix}/${from}/`,
        destination: `${prefix}/${to}/`,
        permanent: true,
      })),
    );
  },
  async headers() {
    return [
      // These names may be updated, so use bounded caching rather than immutable.
      ...["/images/:path*", "/fonts/:path*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      })),
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          ...(!publicIndexing
            ? [{ key: "X-Robots-Tag", value: "noindex, follow" }]
            : []),
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://tiles.openfreemap.org; font-src 'self'; connect-src 'self' https://tiles.openfreemap.org; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
          },
          ...(process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://")
            ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
            : []),
        ],
      },
      ...[
        "/api/:path*",
        "/admin/:path*",
        "/verification/:path*",
        "/privacy/",
        "/ko/privacy/",
      ].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      })),
    ];
  },
};

export default nextConfig;
