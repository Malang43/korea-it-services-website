"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { Locale } from "@/types/site";
const MotionContext = createContext({ paused: false, toggle: () => {} });
export function useEnterpriseMotion(){return useContext(MotionContext);}
export function EnterpriseMotion({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <MotionContext value={{ paused, toggle: () => setPaused((p) => !p) }}>
      <div className={`ep-site${paused ? " is-paused" : ""}`}>{children}</div>
    </MotionContext>
  );
}
export function MotionToggle({
  locale,
  hero = false,
}: {
  locale: Locale;
  hero?: boolean;
}) {
  const { paused, toggle } = useContext(MotionContext),
    ko = locale === "ko";
  const text = hero
    ? paused
      ? ko
        ? "시각 효과 재생"
        : "Resume visual motion"
      : ko
        ? "시각 효과 일시 정지"
        : "Pause visual motion"
    : paused
      ? ko
        ? "애니메이션 재생"
        : "Resume animation"
      : ko
        ? "애니메이션 일시 정지"
        : "Pause animation";
  return (
    <button
      type="button"
      className={hero ? "ep-hero-motion" : "discreet-motion-control"}
      aria-pressed={paused}
      onClick={toggle}
    >
      {text}
    </button>
  );
}
