/** Build-time publication gate shared by metadata, sitemap and response headers. */
export function indexingAllowed(env: Record<string, string | undefined>) {
  if (
    env.NODE_ENV !== "production" ||
    env.NETLIFY !== "true" ||
    env.CONTEXT !== "production" ||
    env.VERCEL_ENV === "preview" ||
    env.VERCEL_ENV === "development"
  )
    return false;
  // The new launch approval defaults off, including deployments inheriting older flags.
  if (
    env.SEARCH_LAUNCH_APPROVED !== "true" ||
    env.SEARCH_INDEXING_APPROVED !== "true" ||
    env.CONTENT_PUBLICATION_APPROVED !== "true"
  )
    return false;
  try {
    const url = new URL(env.NEXT_PUBLIC_SITE_URL || "");
    return (
      url.origin === "https://onsiteitdesk.com" &&
      !url.username &&
      !url.password &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash
    );
  } catch {
    return false;
  }
}
export const publicIndexing = indexingAllowed(process.env);
export const indexingRobots = { index: publicIndexing, follow: true };
// Draft legal content and the duplicate contact entry point stay out of search.
export function searchEligible(slug: string) {
  return !["privacy", "contact"].includes(slug);
}
