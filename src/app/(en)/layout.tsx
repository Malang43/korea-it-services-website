import type { ReactNode } from "react";
import { SiteDocument } from "@/components/layout/site-document";
import { englishFont } from "@/lib/english-font";
import "../globals.css";

import "@/app/functionality.css";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en" fontClass={englishFont.variable}>{children}</SiteDocument>;
}

import "@/app/koreatech.css";

import "@/app/refinement.css";

import "@/app/premium.css";

import "@/app/enterprise.css";
