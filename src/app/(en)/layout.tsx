import type {Viewport} from "next";
export const viewport:Viewport={width:"device-width",initialScale:1};
import type { ReactNode } from "react";
import { SiteDocument } from "@/components/layout/site-document";
import "../english-font.css";
import "../globals.css";

import "@/app/functionality.css";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en" fontClass="font-english">{children}</SiteDocument>;
}









import "@/app/enterprise-base.css";
