"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import type { Locale } from "@/types/site";
const GalleryLightbox = dynamic(() => import("./gallery-lightbox"), { ssr: false });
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
  const last = useRef<HTMLButtonElement | null>(null);
  const close = () => {
    setSelected(null);
    last.current?.focus();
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
      {selected !== null && <GalleryLightbox photo={galleryPhotos[selected]} locale={locale} close={close} />}
    </div>
  );
}
