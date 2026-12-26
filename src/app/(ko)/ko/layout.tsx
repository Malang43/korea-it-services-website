import type {Viewport} from "next";
export const viewport:Viewport={width:"device-width",initialScale:1};
import type { ReactNode } from "react";
import { SiteDocument } from "@/components/layout/site-document";
import "../../korean-font.css";
import "../../globals.css";

import "@/app/functionality.css";

export default function KoreanLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="ko" fontClass="font-korean">{children}</SiteDocument>;
}









import "@/app/enterprise-base.css";
