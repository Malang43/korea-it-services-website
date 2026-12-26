"use client";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Globe2,
  Menu,
  X,
  ChevronDown,
  Headset,
  MessageSquare,
  Network,
  Layers3,
  Server,
  Monitor,
  Video,
  Recycle,
  Cable,
} from "lucide-react";
import { BrandMark } from "./brand-mark";
import {WhatsAppIcon} from './contact-icons';
import { platformServices } from "@/lib/platform-service-catalog";
import type { Locale } from "@/types/site";
export const epPath = (locale: Locale, slug = "") =>
  `${locale === "ko" ? "/ko" : ""}/${slug ? slug + "/" : ""}`;
export const serviceIcons = {
  headset: Headset,
  layers: Layers3,
  network: Network,
  server: Server,
  monitor: Monitor,
  video: Video,
  recycle: Recycle,
  cable: Cable,
};
export interface PlatformContacts {
  phone?: string;
  whatsappUrl?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
}
export function PlatformHeader({
  locale,
  slug = "",
}: {
  locale: Locale;
  slug?: string;
}) {
  const [open, setOpen] = useState(false),
    nav = useRef<HTMLElement>(null),
    toggle = useRef<HTMLButtonElement>(null);
  const ko = locale === "ko",
    t = (a: string, b: string) => (ko ? b : a);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const details = nav.current?.querySelector<HTMLDetailsElement>("details[open]");
        if (details) {details.removeAttribute("open");details.querySelector<HTMLElement>("summary")?.focus();}
        if (open) {setOpen(false);toggle.current?.focus();}
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="ep-header">
      <div className="ep-header-inner">
        <a href={epPath(locale)} className="ep-brand">
          <BrandMark />
          <span>
            ONSITE IT <b>DESK</b>
            <small>
              {t(
                "LOCAL ENGINEERS. GLOBAL IT SUPPORT.",
                "현지 엔지니어. 글로벌 IT 지원.",
              )}
            </small>
          </span>
        </a>
        <button
          ref={toggle}
          type="button"
          className="ep-menu"
          aria-label={t("Navigation menu", "메뉴 열기")}
          aria-expanded={open}
          aria-controls="ep-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          ref={nav}
          id="ep-navigation"
          className={open ? "is-open" : ""}
          aria-label={t("Main navigation", "주 메뉴")}
        >
          <details className="ep-services-menu">
            <summary>
              {t("Services", "서비스")} <ChevronDown size={14} />
            </summary>
            <div>
              {platformServices.map((s) => (
                <a
                  href={
                    epPath(locale, `services/${s.slug}`) +
                    (s.id === "rack" ? "#rack-and-stack" : "")
                  }
                  key={s.id}
                >
                  {s.title[locale]}
                  <ArrowUpRight size={15} />
                </a>
              ))}
              <a href={epPath(locale, "services")}>
                {t("Explore all IT services", "모든 IT 서비스 살펴보기")}
                <ArrowRight size={15} />
              </a>
            </div>
          </details>
          <a href={`${epPath(locale)}#coverage`}>
            {t("Coverage", "지원 지역")}
          </a>
          <a href={`${epPath(locale)}#engineers`}>
            {t("Engineers", "엔지니어")}
          </a>
          <a href={epPath(locale, "pricing")}>{t("Pricing", "요금")}</a>
          <a href={epPath(locale, "about")}>{t("About", "소개")}</a>
          <a href={epPath(locale, "blog")}>{t("Resources", "자료")}</a>
          <a className="ep-button ep-mobile-partner-action" href={epPath(locale, "become-a-partner")}>
            {t("Become a Partner", "파트너 신청")}<ArrowUpRight size={16}/>
          </a>
        </nav>
        <div className="ep-header-actions">
          <a
            className="ep-language"
            href={epPath(ko ? "en" : "ko", slug)}
            lang={ko ? "en" : "ko"}
            aria-label={ko ? "EN · Switch to English" : "한국어 · 언어 전환"}
          >
            <Globe2 size={17} />
            {ko ? "EN" : "한국어"}
          </a>
          <a className="ep-button" href={epPath(locale, "become-a-partner")}>
            {t("Become a Partner", "파트너 신청")}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
export function PlatformDialog({
  title,
  children,
  onClose,
  locale,
  wide=false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  locale: Locale;
  wide?: boolean;
}) {
  const titleId=useId();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    const dialog = ref.current;
    dialog?.showModal();
    return () => {
      dialog?.close();
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      className={`ep-dialog${wide?" ep-dialog-wide":""}`}
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const els = [
          ...e.currentTarget.querySelectorAll<HTMLElement>(
            'a[href],button:not([disabled]),input,select,textarea,[tabindex="0"]',
          ),
        ].filter((el) => el.getClientRects().length);
        if (!els.length) return;
        const first = els[0],
          last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }}
    >
      <header>
        <span className="ep-kicker">ONSITE IT DESK</span>
        <button
          type="button"
          onClick={onClose}
          aria-label={locale === "ko" ? "닫기" : "Close panel"}
          autoFocus
        >
          <X />
        </button>
      </header>
      <div className="ep-dialog-scroll" tabIndex={0}>
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}
export function SupportConsole({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false),
    button = useRef<HTMLButtonElement>(null);
  const ko = locale === "ko",
    t = (a: string, b: string) => (ko ? b : a);
  const items = [
    ["#engineers", "Find an Engineer", "엔지니어 찾기"],
    ["pricing#estimate-builder", "Calculate Pricing", "요금 계산"],
    ["book-engineer", "Request IT Support", "IT 지원 요청"],
    ["get-quotation", "Get a Quotation", "견적 요청"],
    [
      "services/it-equipment-supply-fiber-optics#enquiry",
      "Purchase IT Equipment",
      "IT 장비 공급 문의",
    ],
    [
      "services/it-equipment-supply-fiber-optics#enquiry",
      "Request Fiber Optic Services",
      "광 연결 서비스 문의",
    ],
    [
      "services/it-asset-lifecycle#enquiry",
      "Request IT Decommissioning",
      "IT 자산 철거 요청",
    ],
    ["become-a-partner", "Become a Partner", "파트너 신청"],
    ["contact", "Contact Human Support", "담당자에게 문의"],
  ];
  return (
    <aside
      className="ep-support"
      aria-label={t("Customer support", "고객 지원")}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      {open && (
        <div className="ep-support-panel" id="ep-support-panel">
          <div>
            <Headset />
            <strong>{t("How can we help?", "무엇을 도와드릴까요?")}</strong>
            <button
              type="button"
              aria-label={t("Close support", "지원 메뉴 닫기")}
              onClick={() => {
                setOpen(false);
                button.current?.focus();
              }}
            >
              <X size={18} />
            </button>
          </div>
          <p>
            {t(
              "Guided navigation · connect with our team",
              "안내 메뉴 · 담당자 연결",
            )}
          </p>
          <nav aria-label={t("Support quick actions", "지원 바로가기")}>
            <a className="whatsapp-button" href="https://wa.me/821064920015"><WhatsAppIcon/>{t('24/7 · WhatsApp request intake','24시간 · WhatsApp 문의')}</a>
            <a href="tel:+821064920015">+82 10-6492-0015</a>
            <a href="mailto:info@onsiteitdesk.com">info@onsiteitdesk.com</a>
            {items.map(([s, en, kr]) => (
              <a
                key={en}
                href={
                  s.startsWith("#")
                    ? epPath(locale) + s
                    : s.includes("#")
                      ? epPath(locale, s.split("#")[0]) + "#" + s.split("#")[1]
                      : epPath(locale, s)
                }
                onClick={() => setOpen(false)}
              >
                {t(en, kr)}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
          <p>{t('Requests accepted 24/7. Dispatch and response times are subject to confirmation.','요청은 24시간 접수합니다. 출동 및 응답 시간은 별도 확인 후 안내합니다.')}</p>
        </div>
      )}
      <button
        ref={button}
        className="ep-support-toggle"
        type="button"
        aria-expanded={open}
        aria-controls={open ? "ep-support-panel" : undefined}
        onClick={() => setOpen(!open)}
      >
        <MessageSquare size={20} />
        {t("Support", "고객 지원")}
        {open ? <X size={16} /> : <span className="ep-support-dot" />}
      </button>
    </aside>
  );
}
