import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import { isActivePage, localizedPath, primaryNavigation } from "@/lib/routes";
import type { Locale } from "@/types/site";

export function DesktopNavigation({ locale, currentSlug }: { locale: Locale; currentSlug: string }) {
  return <nav className="hidden items-center gap-7 lg:flex" aria-label={getDictionary(locale).primaryNav}>
    {primaryNavigation.map((item) => <Link key={item.slug} href={localizedPath(locale, item.slug)} className={`nav-link ${isActivePage(currentSlug, item.slug) ? "is-active" : ""}`} aria-current={isActivePage(currentSlug, item.slug) ? "page" : undefined}>{item.label[locale]}</Link>)}
  </nav>;
}
