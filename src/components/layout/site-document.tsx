import type { ReactNode } from "react";
import { preload } from "react-dom";
import type { Locale } from "@/types/site";
import '@/app/professional-refinement.css';
import '@/app/consolidated-refinement.css';
import '@/app/ux-refinement.css';

export function SiteDocument({ children, locale, fontClass }: { children: ReactNode; locale: Locale; fontClass: string }) {
  preload(`/fonts/pretendard/${locale === "ko" ? "LocalKoreanSubset" : "LocalLatinSubset"}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <html lang={locale} data-scroll-behavior="smooth" className={fontClass}><body className="flex min-h-screen flex-col">{children}</body></html>;
}
