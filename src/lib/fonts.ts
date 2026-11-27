import localFont from "next/font/local";

export const pretendard = localFont({
  src: "../../public/fonts/pretendard/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
  preload: false,
  fallback: ["Arial", "Apple SD Gothic Neo", "Noto Sans KR", "sans-serif"],
});
