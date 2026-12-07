"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X, Globe2 } from "lucide-react";
import { services } from "@/content/koreatech";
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

export function Navigation({ locale, slug }: { locale: Locale; slug: string }) {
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
    ["book-engineer", ko ? "엔지니어 요청" : "Book an Engineer"],
    ["pricing", ko ? "요금 안내" : "Pricing"],
    ["industries", ko ? "산업별 지원" : "Industries"],
    ["projects", ko ? "프로젝트 경험" : "Projects"],
    ["technology-expertise", ko ? "기술 역량" : "Expertise"],
    ["about", ko ? "회사 소개" : "About"],
    ["insights", ko ? "자료실" : "Resources"],
  ];
  return (
    <header className="kt-header">
      <div className="kt-header-inner">
        <a
          className="kt-brand"
          href={path(locale)}

          aria-label={ko ? "온사이트 IT 지원 홈" : "Onsite IT Support home"}
        >
          <BrandMark />
          <span>
            ONSITE IT<small>SUPPORT</small>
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
                  {services.map((s) => (
                    <a
                      key={s.slug}
                      href={path(locale, `services/${s.slug}`)}
                      onClick={() => {
                        setMega(false);
                        setMobile(false);
                      }}
                    >
                      {s.title[locale]}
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
              href={path(locale, s)}
              onClick={() => setMobile(false)}
              aria-current={slug === s ? "page" : undefined}
            >
              {t}
            </a>
          ))}
          <a
            className="kt-language"
            href={path(ko ? "en" : "ko", slug)}
            lang={ko ? "en" : "ko"}
            hrefLang={ko ? "en" : "ko"}
          >
            <Globe2 size={15} />
            {ko ? "EN" : "한국어"}
          </a>
          <a className="kt-button kt-nav-quote" href={path(locale, "contact")}>
            {ko ? "견적 요청" : "Request a quote"}
          </a>
        </nav>
      </div>
    </header>
  );
}
export function BrandMark() {
  return (
    <svg viewBox="0 0 44 44" width="42" height="42" aria-hidden="true">
      <path
        d="M12 10h20v24H12zM6 22h12m8 0h12"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M26 12h10V5M26 32h10v7"
        fill="none"
        stroke="#06b6d4"
        strokeWidth="2"
      />
      <circle cx="9" cy="7" r="3" fill="#06b6d4" />
      <circle cx="9" cy="37" r="3" fill="#06b6d4" />
    </svg>
  );
}

export const galleryPhotos = [
  {
    file: "cisco-network-deployment",
    category: "network",
    en: "Cisco Catalyst routers and firewall connectivity",
    ko: "Cisco Catalyst 라우터 및 방화벽 연결",
  },
  {
    file: "enterprise-router-firewall-rack",
    category: "network",
    en: "Enterprise network rack and equipment mounting",
    ko: "기업 네트워크 랙 및 장비 장착",
  },
  {
    file: "router-console-connection",
    category: "console",
    en: "Physical console connection for remote engineering",
    ko: "원격 엔지니어링을 위한 물리적 콘솔 연결",
  },
  {
    file: "meraki-router-connectivity",
    category: "network",
    en: "Meraki equipment and router Ethernet connections",
    ko: "Meraki 장비 및 라우터 이더넷 연결",
  },
  {
    file: "enterprise-network-connectivity",
    category: "network",
    en: "Network rack connectivity and fiber connections",
    ko: "네트워크 랙 및 광 연결",
  },
  {
    file: "cisco-catalyst-console-support",
    category: "console",
    en: "Cisco Catalyst Edge console and network support",
    ko: "Cisco Catalyst Edge 콘솔 및 네트워크 지원",
  },
];
export function Gallery({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  const [filter, setFilter] = useState("all"),
    [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null),
    last = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (selected !== null) dialog.current?.showModal();
  }, [selected]);
  const close = () => {
    dialog.current?.close();
    setSelected(null);
    last.current?.focus();
  };
  const trapFocus = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Tab") {
      event.preventDefault();
      dialog.current?.querySelector<HTMLButtonElement>("button")?.focus();
    }
  };
  const visible = (compact ? galleryPhotos.slice(0, 3) : galleryPhotos).filter(
    (p) => filter === "all" || p.category === filter,
  );
  return (
    <div className="kt-gallery">
      <div
        className="kt-filters"
        aria-label={locale === "ko" ? "사진 분류" : "Photo categories"}
      >
        {[
          ["all", locale === "ko" ? "전체" : "All experience"],
          ["network", locale === "ko" ? "네트워크" : "Network infrastructure"],
          [
            "console",
            locale === "ko" ? "콘솔 및 원격 지원" : "Console & remote hands",
          ],
        ].map(([v, t]) => (
          <button
            key={v}
            aria-pressed={filter === v}
            onClick={() => setFilter(v)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="kt-gallery-grid">
        {visible.map((p) => (
          <button
            className="kt-photo-card"
            key={p.file}
            onClick={(e) => {
              last.current = e.currentTarget;
              setSelected(galleryPhotos.indexOf(p));
            }}
          >
            <div className="kt-photo-frame">
              <Image
                src={`/images/projects/${p.file}.webp`}
                alt={p[locale]}
                fill
                sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
              <span className="kt-photo-open">
                {locale === "ko" ? "사진 보기" : "View photograph"}
              </span>
            </div>
            <span className="kt-photo-caption">{p[locale]}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        onKeyDown={trapFocus}
        className="kt-lightbox"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onClose={() => {
          setSelected(null);
          last.current?.focus();
        }}
        aria-labelledby="kt-photo-title"
      >
        {selected !== null && (
          <div className="kt-lightbox-inner">
            <button
              autoFocus
              onClick={close}
              className="kt-lightbox-close"
              aria-label={locale === "ko" ? "닫기" : "Close photograph"}
            >
              <X />
            </button>
            <div className="kt-lightbox-image">
              <Image
                src={`/images/projects/${galleryPhotos[selected].file}.webp`}
                alt={galleryPhotos[selected][locale]}
                fill
                sizes="90vw"
                style={{ objectFit: "contain" }}
              />
            </div>
            <p id="kt-photo-title">{galleryPhotos[selected][locale]}</p>
            <p className="kt-caption">
              {locale === "ko"
                ? "이전 전문 엔지니어링 경험 · 식별 정보는 영구 가림 처리되었습니다."
                : "Prior professional engineering experience · Identifying details permanently redacted."}
            </p>
          </div>
        )}
      </dialog>
    </div>
  );
}
