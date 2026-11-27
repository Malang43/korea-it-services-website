import type { ReactNode } from "react";
import type { Locale } from "@/types/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileContactBar } from "@/components/layout/mobile-contact-bar";
import { getDictionary } from "@/lib/dictionaries";

export function SiteShell({ children, locale, currentSlug, footerVariant }: { children: ReactNode; locale: Locale; currentSlug: string; footerVariant?: "english" }) {
  const showContactBar = currentSlug !== "contact";
  return <>
    <a href="#main" className="skip-link">{getDictionary(locale).skip}</a>
    <Header locale={locale} currentSlug={currentSlug} />
    <main id="main" tabIndex={-1} className={`flex-1 ${showContactBar ? "pb-16 sm:pb-0" : ""}`}>{children}</main>
    <Footer locale={locale} homepage={locale === "en" && (currentSlug === "" || footerVariant === "english")} />
    {showContactBar && <MobileContactBar locale={locale} />}
  </>;
}
