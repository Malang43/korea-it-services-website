import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import { localizedPath } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";
import type { Locale } from "@/types/site";

export function Brand({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <Link prefetch={false} href={localizedPath(locale)} className="brand-lockup inline-flex shrink-0 items-center gap-2 font-extrabold sm:gap-2.5" aria-label={`${siteConfig.name} — ${locale === "ko" ? "홈" : "home"}`}>
    {siteConfig.logoPath ? <Image src={siteConfig.logoPath} width={32} height={32} loading="eager" alt="" className="h-8 w-8 object-contain" /> : <span className="logo-placeholder" aria-hidden="true" title={t.logoPending}>LOGO</span>}
    <span className="tracking-tight max-[360px]:hidden">{siteConfig.name}</span>
  </Link>;
}
