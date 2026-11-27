import type { ReactNode } from "react";
import { SiteDocument } from "@/components/layout/site-document";
import "../../korean-font.css";
import "../../globals.css";
import "../../home.css";
import "../../english-pages.css";
import "../../korean-pages.css";

import "@/app/functionality.css";

export default function KoreanLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="ko" fontClass="font-korean">{children}</SiteDocument>;
}
