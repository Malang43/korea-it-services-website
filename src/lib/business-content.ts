import { siteConfig } from "@/lib/site-config";
import type { Locale } from "@/types/site";
export function businessFacts(locale: Locale): [string, string][] {
  return locale === "en" ? [
    ["Legal name", siteConfig.legalName || "Pending verification"], ["Business type", siteConfig.businessType.en || "Registration and tax status pending verification"],
    ["Registration no.", siteConfig.registration || "Pending verification"], ["Registered", siteConfig.founded.en || "Date and place pending verification"],
    ["Representative", siteConfig.representative.en || "Identity pending approval"], ["Languages", siteConfig.languages.en || "Approved language proficiency details pending"], ["Base", siteConfig.address.en || "Business address pending approval"],
  ] : [
    ["상호", siteConfig.legalName || "법적 상호 확인 중"], ["사업자 유형", siteConfig.businessType.ko || "등록·과세 유형 확인 중"], ["사업자등록번호", siteConfig.registration || "확인 중"],
    ["등록", siteConfig.founded.ko || "설립일·등록지 확인 중"], ["대표", siteConfig.representative.ko || "신원 및 공개 승인 대기"], ["언어", siteConfig.languages.ko || "업무 언어·숙련도 확인 중"], ["소재지", siteConfig.address.ko || "사업장 주소 승인 대기"],
  ];
}
