"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { BlueprintCorners } from "@/components/ui/blueprint-corners";
import { isActivePage, localizedPath, primaryNavigation } from "@/lib/routes";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/types/site";

export function MobileNavigation({ locale, currentSlug, brand, desktopNavigation, actions }: {
  locale: Locale; currentSlug: string; brand: ReactNode; desktopNavigation: ReactNode; actions: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const t = getDictionary(locale);

  useEffect(() => {
    if (open) navigation.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) { setOpen(false); trigger.current?.focus(); }
    }
    const desktop = matchMedia("(min-width: 1024px)");
    function closeOnDesktop(event: MediaQueryListEvent) { if (event.matches) setOpen(false); }
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => { document.removeEventListener("keydown", escape); desktop.removeEventListener("change", closeOnDesktop); };
  }, [open]);

  return <>
    <div className="header-row mx-auto max-w-6xl px-4 sm:px-6">
      {brand}
      {desktopNavigation}
      <div className="header-actions flex items-center gap-1.5 sm:gap-3">
        {actions}
        <button type="button" ref={trigger} className="mobile-menu-trigger lg:hidden" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? t.closeMenu : t.menu} onClick={() => setOpen((value) => !value)}>
          <Menu size={22} strokeWidth={1.5} strokeLinecap="square" aria-hidden="true" />
        </button>
      </div>
    </div>
    <nav id="mobile-navigation" ref={navigation} aria-label={t.mobileNav} hidden={!open} className="mobile-navigation lg:hidden">
      <div className="mx-auto max-w-6xl px-4 pt-2 sm:px-6">
        {primaryNavigation.map((item) => <Link key={item.slug} href={localizedPath(locale, item.slug)} aria-current={isActivePage(currentSlug, item.slug) ? "page" : undefined} onClick={() => setOpen(false)}>{item.label[locale]}</Link>)}
        <Link href={localizedPath(locale, "contact")} className="btn-dark blueprint mobile-quote" onClick={() => setOpen(false)}><BlueprintCorners />{t.quote}</Link>
      </div>
    </nav>
  </>;
}
