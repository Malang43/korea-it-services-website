import localFont from "next/font/local";

export const englishFont = localFont({
  src: "../../public/fonts/pretendard/LocalLatinSubset.woff2",
  variable: "--font-pretendard", weight: "45 920", display: "swap", preload: true,
  fallback: ["Arial", "Apple SD Gothic Neo", "Noto Sans KR", "sans-serif"],
});
