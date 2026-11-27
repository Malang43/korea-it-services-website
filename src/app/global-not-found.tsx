import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = { title: `404 | ${siteConfig.name}`, robots: { index: false, follow: true } };
export default function GlobalNotFound() {
  return <html lang="en"><body><main className="mx-auto max-w-3xl px-6 py-24">
    <p>404</p><h1 className="my-6 text-4xl font-bold">Page not found</h1>
    <p>The requested page could not be found.</p>
    <p lang="ko" className="my-6">요청하신 페이지를 찾을 수 없습니다.</p>
    <nav aria-label="Return to homepage" className="flex gap-6"><Link href="/" className="underline">English homepage</Link><Link href="/ko/" lang="ko" className="underline">한국어 홈페이지</Link></nav>
  </main></body></html>;
}
