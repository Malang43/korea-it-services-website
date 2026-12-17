import { siteConfig } from "@/lib/site-config";
import { ImageResponse } from "next/og";
import {officialLogoData} from '@/lib/official-logo-data';

export const dynamic = "force-static";

// Official owner-supplied logo; preserve the established card copy and URL.
export async function GET() {
  const logo=await officialLogoData();
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: "80px", background: "#0b1426", color: "#ffffff", borderBottom: "12px solid #06b6d4" }}>
    {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse uses a data-backed image, not Next Image. */}
    <img src={logo} alt="Onsite IT Desk official logo" width={112} height={112} style={{position:'absolute',right:56,top:48}}/>
    <div style={{ fontSize: 24, color: "#67d6e7", marginBottom: 36 }}>{siteConfig.name.toUpperCase()}</div>
    <div style={{ fontSize: 72, lineHeight: 1.1, fontWeight: 700, maxWidth: 1000 }}>On-site technical support in Korea.</div>
    <div style={{ fontSize: 26, marginTop: 40, color: "#b8b8b8" }}>Field deployment · Smart hands · Data-centre installations</div>
  </div>, { width: 1200, height: 630 });
}
