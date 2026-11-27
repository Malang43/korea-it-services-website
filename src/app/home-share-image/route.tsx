import { siteConfig } from "@/lib/site-config";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";

// Original typographic social artwork, with no fabricated logo or project photo.
export function GET() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: "80px", background: "#111111", color: "#ffffff", borderBottom: "12px solid #c92d24" }}>
    <div style={{ fontSize: 24, color: "#ef382e", marginBottom: 36 }}>{siteConfig.name.toUpperCase()}</div>
    <div style={{ fontSize: 72, lineHeight: 1.1, fontWeight: 700, maxWidth: 1000 }}>On-site technical support in Korea.</div>
    <div style={{ fontSize: 26, marginTop: 40, color: "#b8b8b8" }}>Field deployment · Smart hands · Data-centre installations</div>
  </div>, { width: 1200, height: 630 });
}
