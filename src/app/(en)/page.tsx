import { EnglishHomepage } from "@/components/sections/english-home";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";
import { pageGraph } from "@/lib/structured-data";
import type { Metadata } from "next";
import "@/app/home.css";

const title = `On-site technical support in Korea | ${siteConfig.name}`;
const description = `Explore ${siteConfig.name}’s field deployment, smart hands, data-centre installation, office IT support and equipment decommissioning services in Korea.`;
const shareImage = { url: "/home-share-image/", width: 1200, height: 630, alt: `${siteConfig.name} — on-site technical support in Korea` };
export const metadata: Metadata = {
  ...pageMetadata(pages[0], "en"), title, description,
  openGraph: { title, description, url: "/", type: "website", siteName: siteConfig.name, locale: "en_US", alternateLocale: "ko_KR", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

export default function EnglishHome() {
  const graph = pageGraph("", "en", title, description);
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} /><EnglishHomepage /></>;
}
