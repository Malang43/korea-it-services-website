import Link from "next/link";
import { Brand } from "@/components/layout/brand";
import { OutlineWord } from "@/components/ui/outline-word";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/lib/dictionaries";
import { footerNavigation, localizedPath } from "@/lib/routes";
import { phoneHref, siteConfig } from "@/lib/site-config";
import type { Locale } from "@/types/site";

export function Footer({ locale, homepage = false }: { locale: Locale; homepage?: boolean }) {
  const t = getDictionary(locale);
  return <footer className={`site-footer bg-ink text-white${homepage ? " home-footer" : ""}`}>
    <OutlineWord />
    <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <Brand locale={locale} />
        <p className="mt-4 max-w-sm text-[15px] text-white/70">{homepage || locale === "ko" ? siteConfig.descriptions[locale] : t.intro}</p>
        <p className="mt-6 text-sm text-white/70">{siteConfig.legalName || t.legalPending}{siteConfig.registration ? <><br />{siteConfig.registration}</> : homepage && <><br />Business registration pending confirmation.</>}</p>
      </div>
      <div className="text-sm text-white/70">
        <h2 className="footer-label">{t.address}</h2>
        <p className="mt-3">{siteConfig.address[locale] || t.addressPending}{homepage && !siteConfig.address[locale] && <><br />City and postal address to be confirmed.</>}</p>
        <h2 className="footer-label mt-6">{t.hours}</h2>
        <p className="mt-3">{siteConfig.hours[locale] || t.hoursPending}{homepage && !siteConfig.hours[locale] && <><br />After-hours availability to be agreed.</>}</p>
      </div>
      <div className="text-sm text-white/70">
        <h2 className="footer-label">{t.contact}</h2>
        <ul className="mt-3 grid gap-2">
          <li>{siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : <span className="asset-pending">{t.emailPending}</span>}</li>
          <li>{siteConfig.phone ? <a href={phoneHref(siteConfig.phone)}>{siteConfig.phone}</a> : <span className="asset-pending">{t.phonePending}</span>}</li>
          <li>{siteConfig.whatsappUrl ? <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp<span className="sr-only"> ({locale === "ko" ? "새 탭" : "new tab"})</span></a> : <span className="asset-pending">{t.whatsappPending}</span>}</li>
          <li>{siteConfig.linkedinUrl ? <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> ({locale === "ko" ? "새 탭" : "new tab"})</span></a> : <span className="asset-pending">{t.linkedinPending}</span>}</li>
        </ul>
        <ul className="mt-6 grid gap-2">
          {footerNavigation.map((item) => <li key={item.slug}><Link href={localizedPath(locale, item.slug)}>{item.label[locale]}</Link></li>)}
          <li>{siteConfig.brochurePath ? <a href={siteConfig.brochurePath}>{t.brochure}</a> : <span className="asset-pending">{t.documentPending}</span>}</li>
        </ul>
      </div>
    </Container>
    <div className="border-t border-white/10">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-5 text-xs text-white/55">
        <p>© {new Date().getUTCFullYear()} {siteConfig.name}. {t.copyright}</p>
        <div className="flex flex-wrap gap-4"><Link href={localizedPath(locale, "privacy")}>{t.privacy}</Link><span>{homepage ? "Local support. Clear handovers." : t.footerNote}</span></div>
      </Container>
    </div>
  </footer>;
}
