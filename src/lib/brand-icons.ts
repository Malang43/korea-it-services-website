import type { Metadata } from "next";
import { approvedAssets } from "@/content/approved-assets";
import { siteConfig } from "@/lib/site-config";

export function brandIcons(): Metadata["icons"] {
  if (siteConfig.faviconPath !== approvedAssets.favicon) return { icon: siteConfig.faviconPath || "data:," };
  return {
    icon: [
      { url: approvedAssets.favicon, type: "image/svg+xml" },
      { url: approvedAssets.faviconIco, type: "image/x-icon", sizes: "32x32" },
    ],
    apple: { url: approvedAssets.appleIcon, sizes: "180x180", type: "image/png" },
  };
}
