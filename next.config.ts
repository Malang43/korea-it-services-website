import type { NextConfig } from "next";
import { publicIndexing } from "./src/lib/indexing";

const nextConfig: NextConfig = {
  // Netlify's deployment context is build-time data, not a guaranteed function env.
  // This non-secret constant is compiled by Next; credentials remain runtime-only.
  env: {
    CONTACT_PRODUCTION_BUILD:
      process.env.NETLIFY === "true" && process.env.CONTEXT === "production"
        ? "true"
        : "false",
  },
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  devIndicators: false,
  // Keep WebP's lower encoding cost; Netlify also negotiates formats via Image CDN.
  images: { formats: ["image/webp"], minimumCacheTTL: 86400 },
  experimental: { globalNotFound: true },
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
              "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
          },
          ...(process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://")
            ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
            : []),
        ],
      },
      ...[
        "/api/:path*",
        "/verification/:path*",
        "/privacy/",
        "/ko/privacy/",
        "/contact/",
        "/ko/contact/",
      ].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      })),
    ];
  },
};

export default nextConfig;
