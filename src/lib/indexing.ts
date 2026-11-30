/** Build-time publication gate shared by metadata, sitemap and response headers. */
export function indexingAllowed(env: Record<string, string | undefined>) {
  if (env.NODE_ENV !== "production" || env.VERCEL_ENV === "preview" || env.VERCEL_ENV === "development" || (env.CONTEXT !== undefined && env.CONTEXT !== "production")) return false;
  if (env.SEARCH_INDEXING_APPROVED !== "true" || env.CONTENT_PUBLICATION_APPROVED !== "true") return false;
  try {
    const url = new URL(env.NEXT_PUBLIC_SITE_URL || "");
    return url.protocol === "https:" && !url.username && !url.password && url.pathname === "/" && !url.search && !url.hash && !/^(localhost|127\.|\[::1\])/.test(url.hostname);
  } catch { return false; }
}
// Review deployment: indexing stays off regardless of inherited launch flags.
export const publicIndexing = false;
export const indexingRobots = { index: publicIndexing, follow: true };
