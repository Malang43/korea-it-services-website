import Link from "next/link";
import type { Locale, PageDefinition } from "@/types/site";
import { SiteShell } from "@/components/layout/site-shell";
import { Container } from "@/components/ui/container";
import { BlueprintCorners } from "@/components/ui/blueprint-corners";
import { getDictionary } from "@/lib/dictionaries";
import { localizedPath } from "@/lib/routes";

export function StageOnePage({ page, locale }: { page: PageDefinition; locale: Locale }) {
  const t = getDictionary(locale);
  return <SiteShell locale={locale} currentSlug={page.slug}>
    <section className="border-b border-line py-14 sm:py-16" aria-labelledby="page-title">
      <Container>
        <p className="eyebrow">{t.foundation}</p>
        <h1 id="page-title" className="mt-5 max-w-3xl text-4xl sm:text-5xl">{page.title[locale]}</h1>
        <div className="blueprint mt-8 max-w-2xl border border-line bg-white p-6">
          <BlueprintCorners />
          <h2 className="text-xl! leading-snug!">{t.pendingTitle}</h2>
          <p className="mt-3 text-mute">{t.pendingText}</p>
          {page.slug && <Link href={localizedPath(locale)} className="mt-6 inline-block font-semibold text-brand-text underline underline-offset-4">{t.homeLink}</Link>}
        </div>
      </Container>
    </section>
  </SiteShell>;
}
