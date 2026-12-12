import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  MapPin,
} from "lucide-react";
import { BrandMark } from "./brand-mark";
import type { Locale } from "@/types/site";
import { localizedPath as epPath } from "@/lib/routes";
import type { PlatformContacts } from "./platform-ui";
import {SocialLinks} from "./social-links";
export function PlatformFooter({
  locale,
  contacts = {},
}: {
  locale: Locale;
  contacts?: PlatformContacts;
}) {
  const ko = locale === "ko",
    t = (a: string, b: string) => (ko ? b : a);
  return (
    <footer className="ep-footer" id="contact">
      <div className="ep-footer-top">
        <div>
          <span className="ep-kicker">
            {t("LET’S GET TO WORK", "함께 시작하세요")}
          </span>
          <h2>
            {t(
              "Your next project. Our local support.",
              "다음 프로젝트를 위한 현지 IT 지원.",
            )}
          </h2>
          <a className="ep-email" href="mailto:info@onsiteitdesk.com">
            <Mail size={20} />
            info@onsiteitdesk.com
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="ep-actions">
          <a className="ep-button" href={epPath(locale, "get-quotation")}>
            {t("Get a Quotation", "견적 요청")}
            <ArrowUpRight size={17} />
          </a>
          <a
            className="ep-button ep-button-outline"
            href={epPath(locale, "book-engineer")}
          >
            {t("Book an Engineer", "엔지니어 예약")}
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
      <div className="ep-footer-details">
        <div>
          <a className="ep-brand" href={epPath(locale)}>
            <BrandMark />
            <span>
              ONSITE IT <b>DESK</b>
            </span>
          </a>
          <p>
            {t("Public brand: Onsite IT Desk", "공개 브랜드: Onsite IT Desk")}
            <br />
            {t(
              "Registered business: Onsite IT Support",
              "등록 상호: 온사이트 아이티 서포트",
            )}
            <br />
            {t("Business registration", "사업자등록번호")}: 477-76-00656
          </p>
        </div>
        <div>
          <h3>{t("South Korea", "대한민국")}</h3>
          <p>
            <MapPin size={16} />
            {t("Seoul, Republic of Korea", "대한민국 서울")}
          </p>
          {contacts.phone && (
            <a href={`tel:${contacts.phone}`}>{contacts.phone}</a>
          )}
          {contacts.whatsappUrl && (
            <a href={contacts.whatsappUrl}>
              WhatsApp <ArrowUpRight size={14} />
            </a>
          )}
          <SocialLinks contacts={contacts}/>
        </div>
        <nav aria-label={t("Footer links", "하단 링크")}>
          <a href={epPath(locale, "contact")}>{t("Contact Us", "문의하기")}</a>
          <a href={epPath(locale, "become-a-partner")}>
            {t("Become a Partner", "파트너 신청")}
          </a>
          <a href={epPath(locale, "privacy")}>
            {t("Privacy Policy", "개인정보 안내")}
          </a>
          <a href={epPath(locale, "about")}>
            {t("About Onsite IT Desk", "Onsite IT Desk 소개")}
          </a>
        </nav>
      </div>
      <div className="ep-footer-bottom">
        © {new Date().getUTCFullYear()} Onsite IT Desk ·{" "}
        {t(
          "All requests require manual confirmation.",
          "모든 요청은 담당자 확인 후 확정됩니다.",
        )}
      </div>
    </footer>
  );
}
