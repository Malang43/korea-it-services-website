import type { Metadata } from "next";
import { approvedAssets } from "@/content/approved-assets";

export function brandIcons(): Metadata["icons"] {
  // One official family for every locale; legacy env overrides cannot restore old art.
  return {
    icon: [
      { url: approvedAssets.faviconIco, type: "image/x-icon", sizes: "16x16 32x32 48x48 96x96 192x192 256x256" },
      ...[48,96,192,512].map(size=>({url:`/icons/favicon-${size}.png`,type:'image/png',sizes:`${size}x${size}`})),
    ],
    apple: { url: approvedAssets.appleIcon, sizes: "180x180", type: "image/png" },
  };
}
