import Link from "next/link";
import { Brand } from "@/components/layout/brand";
import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { BlueprintCorners } from "@/components/ui/blueprint-corners";
import { getDictionary } from "@/lib/dictionaries";
import { localizedPath } from "@/lib/routes";
import type { Locale } from "@/types/site";

export function Header({ locale, currentSlug }: { locale: Locale; currentSlug: string }) {
  const t = getDictionary(locale);
  const otherLocale = locale === "en" ? "ko" : "en";
  return <header className="site-header sticky top-0 z-40 border-b border-line bg-paper">
    <MobileNavigation
      key={`${locale}:${currentSlug}`}
      locale={locale}
      currentSlug={currentSlug}
      brand={<Brand locale={locale} />}
      desktopNavigation={<DesktopNavigation locale={locale} currentSlug={currentSlug} />}
      actions={<>
        <Link prefetch={false} href={localizedPath(otherLocale, currentSlug)} hrefLang={otherLocale} lang={otherLocale} aria-label={`${t.switchLabel} — ${t.switchDescription}`} className="language-link text-mute hover:text-ink">{t.switchLabel}</Link>
        <Link prefetch={false} href={localizedPath(locale, "contact")} className="btn-dark blueprint header-quote"><BlueprintCorners />{t.quote}</Link>
      </>}
    />
  </header>;
}
