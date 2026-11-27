import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { Container } from "@/components/ui/container";
import { BlueprintCorners } from "@/components/ui/blueprint-corners";
import { OutlineWord } from "@/components/ui/outline-word";
import { siteConfig } from "@/lib/site-config";

export function BlueprintLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "outline" | "white" }) {
  return <Link prefetch={false} href={href} className={`blueprint ${variant === "white" ? "btn ref-btn-white" : `btn-${variant}`}`}><BlueprintCorners />{children}</Link>;
}
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return <section className="ref-hero" aria-labelledby="page-title"><span className="ref-ghost" aria-hidden="true">KURO</span><Container><p className="eyebrow">{eyebrow}</p><h1 id="page-title">{title}</h1>{lead && <p className="ref-lead">{lead}</p>}</Container></section>;
}
export function SectionBand({ title, children, tone = "paper", className = "" }: { title?: string; children: ReactNode; tone?: "paper" | "white"; className?: string }) {
  return <section className={`ref-band ref-${tone} ${className}`}><Container>{title && <div className="ref-heading"><h2>{title}</h2></div>}{children}</Container></section>;
}
export function Checklist({ items }: { items: readonly string[] }) {
  return <div className="ref-checklist blueprint"><BlueprintCorners /><ul>{items.map(item => <li key={item}>{item}</li>)}{items.length % 2 !== 0 && <li className="ref-check-filler" aria-hidden="true" />}</ul></div>;
}
export function Chips({ items }: { items: readonly string[] }) { return <ul className="ref-chips">{items.map(item => <li key={item}>{item}</li>)}</ul>; }
export function ResponsiveTable({ caption, columns, rows, facts = false, compact = false }: { caption: string; columns: readonly string[]; rows: readonly (readonly string[])[]; facts?: boolean; compact?: boolean }) {
  return <div className={`ref-table-group ${facts ? "ref-facts-table" : ""} ${compact ? "ref-compact-table" : ""}`}>
    <div className="blueprint ref-table-frame"><BlueprintCorners /><div className="ref-table-scroll" role="region" aria-label={caption} tabIndex={0}><table><caption className="sr-only">{caption}</caption><thead><tr>{columns.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}>{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div></div>
    {!facts && <p className="ref-table-hint">Swipe sideways to see the whole table.</p>}
  </div>;
}
export type ProcessItem = { title?: string; text: string };
export function ProcessSteps({ items, numberedOnly = false }: { items: readonly ProcessItem[]; numberedOnly?: boolean }) {
  return <ol className={`ref-process ref-process-${items.length} ${numberedOnly ? "ref-process-simple" : ""}`}>{items.map((item, i) => <li key={i} className="blueprint"><BlueprintCorners /><span className="ref-step-number" aria-hidden="true">0{i + 1}</span>{item.title && <h3>{item.title}</h3>}<p>{item.text}</p></li>)}</ol>;
}
export type Question = readonly [string, string];
export function FAQGrid({ items, tone = "paper" }: { items: readonly Question[]; tone?: "paper" | "white" }) {
  return <SectionBand title="Questions" tone={tone}><div className="ref-faq">{items.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}</div></SectionBand>;
}
export type Photo = { id: string; label: string; caption: string; ratio?: "landscape" | "portrait" | "case"; src?: string };
export function PhotoFigure({ photo, hideCaption = false }: { photo: Photo; hideCaption?: boolean }) {
  const src = photo.src?.startsWith("/images/") && !photo.src.includes("..") ? photo.src : undefined;
  return <figure className="blueprint ref-photo"><BlueprintCorners /><div className={`ref-photo-frame ref-photo-${photo.ratio || "landscape"}`}>
    {src ? <Image fill src={src} alt={photo.caption} sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) 50vw, 540px" /> : <div className="ref-photo-pending" role="img" aria-label={`${photo.label}: approved photograph pending`}><ImageOff size={28} strokeWidth={1} aria-hidden="true" /><span>{photo.label}</span><small>Approved photograph pending</small></div>}
  </div>{!hideCaption && <figcaption>{photo.caption}{!src && <span> — asset pending</span>}</figcaption>}</figure>;
}
export function PhotoGallery({ photos, layout = "three" }: { photos: readonly Photo[]; layout?: "three" | "four" | "two" | "narrow" | "stack" }) { return <div className={`ref-gallery ref-gallery-${layout}`}>{photos.map(photo => <PhotoFigure key={photo.id} photo={photo} />)}</div>; }
export function RelatedLinks({ links }: { links: readonly (readonly [string, string])[] }) {
  return <nav className="ref-related" aria-label="Related pages"><Container><p className="eyebrow">Related</p>{links.map(([label, href]) => <Link key={href} href={href}>{label} <span aria-hidden="true">→</span></Link>)}</Container></nav>;
}
export function ContactCTA({ title = "Need an engineer in Korea?", text = siteConfig.commitments.quoteReply.en || "Tell us the task and location. Timing and availability will be confirmed." }: { title?: string; text?: string }) {
  return <section className="ref-cta"><OutlineWord onRed /><Container><div><h2>{title}</h2><p>{text}</p></div><div className="ref-actions"><BlueprintLink href="/contact/" variant="white">Get a quote</BlueprintLink>{siteConfig.whatsappUrl ? <a className="btn-outline-light blueprint" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer"><BlueprintCorners />WhatsApp<span className="sr-only"> (new tab)</span></a> : <span className="btn-outline-light blueprint ref-disabled" aria-disabled="true" title="Approved contact destination pending"><BlueprintCorners />WhatsApp<span className="sr-only"> — destination pending</span></span>}</div></Container></section>;
}
export function DocumentLinks({ includePage = false }: { includePage?: boolean }) {
  return <div className="ref-actions ref-document-links">{includePage && <BlueprintLink href="/capability-statement/" variant="outline">Capability Statement →</BlueprintLink>}{[["Company brochure (PDF)", siteConfig.brochurePath],["Capability statement (PDF)",siteConfig.capabilityPath.en]].map(([label, href]) => href ? <a key={label} className="btn-outline blueprint" href={href}><BlueprintCorners />{label}</a> : <span key={label} className="btn-outline blueprint ref-disabled" aria-disabled="true" title="Approved PDF pending"><BlueprintCorners />{label}<span className="sr-only"> — asset pending</span></span>)}</div>;
}
export function QuoteCaveat() { return <p className="ref-small ref-quote-caveat">{siteConfig.paymentTerms.en || "Each engagement requires an agreed written scope and quote. Rates, travel, taxes, invoice currency, payment terms and cancellation conditions are pending business approval and must be confirmed before booking."}</p>; }
