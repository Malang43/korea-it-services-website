"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Globe2 } from "lucide-react";
import { BrandMark } from "./brand-mark";
import type { Locale } from "@/types/site";

const path = (locale: Locale, slug = "") =>
  `${locale === "ko" ? "/ko" : ""}/${slug ? slug + "/" : ""}`;

export function MapMotion() {
  useEffect(() => {
    const map = document.querySelector(".kt-global");
    if (!map || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => map.classList.toggle("is-visible", entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(map);
    return () => observer.disconnect();
  }, []);
  return null;
}

export function Navigation({ locale, slug, serviceLinks }: { locale: Locale; slug: string; serviceLinks: { slug: string; title: string }[] }) {
  const [mobile, setMobile] = useState(false),
    [mega, setMega] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null),
    serviceToggle = useRef<HTMLButtonElement>(null),
    panel = useRef<HTMLDivElement>(null);
  const ko = locale === "ko";
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (mega) {
          setMega(false);
          serviceToggle.current?.focus();
        } else if (mobile) {
          setMobile(false);
          toggle.current?.focus();
        }
      }
    }
    function outside(e: PointerEvent) {
      if (panel.current && !panel.current.contains(e.target as Node))
        setMega(false);
    }
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, [mega, mobile]);
  const links = [
    ["#coverage", ko ? "지원 지역" : "Coverage"],
    ["pricing", ko ? "요금 안내" : "Pricing"],
    ["industries", ko ? "산업별 지원" : "Industries"],
    ["insights", ko ? "자료실" : "Resources"],
    ["about", ko ? "회사 소개" : "About"],
  ];
  return (
    <header className="kt-header">
      <div className="kt-header-inner">
        <a
          className="kt-brand"
          href={path(locale)}

          aria-label={ko ? "ONSITE IT SUPPORT 홈" : "ONSITE IT SUPPORT home"}
        >
          <BrandMark />
          <span>
            ONSITE IT{" "}<small>SUPPORT</small>
          </span>
        </a>
        <button
          ref={toggle}
          className="kt-menu-toggle"
          onClick={() => {
            setMobile(!mobile);
            setMega(false);
          }}
          aria-expanded={mobile}
          aria-controls="kt-nav"
          aria-label={ko ? "메뉴" : "Navigation menu"}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          id="kt-nav"
          className={mobile ? "kt-nav is-open" : "kt-nav"}
          aria-label={ko ? "주 메뉴" : "Main navigation"}
        >
          <div
            className="kt-service-nav"
            ref={panel}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node))
                setMega(false);
            }}
          >
            <button
              ref={serviceToggle}
              className={
                slug.startsWith("services")
                  ? "kt-nav-link active"
                  : "kt-nav-link"
              }
              onClick={() => setMega(!mega)}
              aria-expanded={mega}
              aria-controls="kt-mega"
            >
              {ko ? "서비스" : "Services"}
              <ChevronDown size={14} />
            </button>
            {mega && (
              <div className="kt-mega" id="kt-mega">
                <div className="kt-mega-intro">
                  <span className="kt-eyebrow">ONSITE IT SUPPORT</span>
                  <h2>
                    {ko
                      ? "현장과 기술을 연결합니다."
                      : "The local expertise behind your infrastructure."}
                  </h2>
                  <a
                    href={path(locale, "services")}
                    onClick={() => {
                      setMega(false);
                      setMobile(false);
                    }}
                  >
                    {ko ? "전체 서비스 보기" : "Explore all services"}
                  </a>
                </div>
                <div className="kt-mega-grid">
                  {serviceLinks.map((s) => (
                    <a
                      key={s.slug}
                      href={path(locale, `services/${s.slug}`)}
                      onClick={() => {
                        setMega(false);
                        setMobile(false);
                      }}
                    >
                      {s.title}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          {links.map(([s, t]) => (
            <a
              key={s}
              className={
                slug === s || slug.startsWith(s + "/")
                  ? "kt-nav-link active"
                  : "kt-nav-link"
              }
              href={s === "#coverage" ? `${path(locale)}#coverage` : path(locale, s)}
              onClick={() => setMobile(false)}
              aria-current={slug === s ? "page" : undefined}
            >
              {t}
            </a>
          ))}
          <a
            className="kt-language"
            aria-label={ko ? "View in English" : "한국어로 보기"}
            href={path(ko ? "en" : "ko", slug)}
            lang={ko ? "en" : "ko"}
            hrefLang={ko ? "en" : "ko"}
          >
            <Globe2 size={15} />
            {ko ? "EN" : "KR"}
          </a>
          <a className="kt-button kt-nav-quote" href={path(locale, "book-engineer")}>
            {ko ? "엔지니어 요청" : "Book an Engineer"}
            <span className="kt-button-arrow" aria-hidden="true">→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
