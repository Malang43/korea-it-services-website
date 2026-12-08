"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { Locale } from "@/types/site";
export default function GalleryLightbox({ photo, locale, close }: { photo: { file: string; en: string; ko: string }; locale: Locale; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); }, []);
  const trapFocus = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Tab") { event.preventDefault(); dialog.current?.querySelector<HTMLButtonElement>("button")?.focus(); }
  };
  return (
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
        onClose={close}
        aria-labelledby="kt-photo-title"
      >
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
                src={`/images/projects/${photo.file}.webp`}
                alt={photo[locale]}
                fill
                sizes="90vw"
                style={{ objectFit: "contain" }}
              />
            </div>
            <p id="kt-photo-title">{photo[locale]}</p>
            <p className="kt-caption">
              {locale === "ko"
                ? "이전 전문 엔지니어링 경험 · 식별 정보는 영구 가림 처리되었습니다."
                : "Prior professional engineering experience · Identifying details permanently redacted."}
            </p>
          </div>
      </dialog>
  );
}
