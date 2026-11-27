import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import { localizedPath } from "@/lib/routes";
import { phoneHref, siteConfig } from "@/lib/site-config";
import type { Locale } from "@/types/site";

export function MobileContactBar({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <nav className="mobile-contact-bar fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 bg-ink text-white sm:hidden" aria-label={t.contact}>
    {siteConfig.phone ? <a href={phoneHref(siteConfig.phone)}>{t.call}</a> : <span aria-disabled="true" title={t.phonePending}>{t.call}<span className="sr-only"> — {t.unavailable}</span></span>}
    {siteConfig.whatsappUrl ? <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">{t.whatsapp}<span className="sr-only"> ({locale === "ko" ? "새 탭" : "new tab"})</span></a> : <span aria-disabled="true" title={t.whatsappPending}>{t.whatsapp}<span className="sr-only"> — {t.unavailable}</span></span>}
    <Link prefetch={false} href={localizedPath(locale, "contact")} className="bg-brand-text">{t.quote}</Link>
  </nav>;
}
