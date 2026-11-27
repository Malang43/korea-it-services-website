import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { Container } from "@/components/ui/container";
import { BlueprintCorners } from "@/components/ui/blueprint-corners";
import { WorldMap } from "@/components/sections/world-map";
import { OutlineWord } from "@/components/ui/outline-word";
import { services, benefits, steps, photos } from "@/content/home";
import { companyText, siteConfig } from "@/lib/site-config";

function Action({ children, href, className = "btn-primary" }: { children: ReactNode; href: string; className?: string }) {
  return <Link prefetch={false} href={href} className={`${className} blueprint`}><BlueprintCorners />{children}</Link>;
}
function SectionHeading({ eyebrow, children, id }: { eyebrow?: string; children: ReactNode; id: string }) {
  return <div className="home-section-heading">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2 id={id} className={eyebrow ? "mt-2" : ""}>{children}</h2></div>;
}
export function EnglishHomepage() {
  return <SiteShell locale="en" currentSlug="">
    <div className="english-home">
      <section className="home-hero" aria-labelledby="home-title">
        <span className="home-outline-word" aria-hidden="true">KURO</span>
        <Container className="home-hero-grid">
          <div><p className="eyebrow">Seoul, Republic of Korea</p>
            <h1 id="home-title">Your engineers on the ground in <span className="text-brand">Korea.</span></h1>
            <p className="home-lead">On-site deployment, smart hands, data-centre installations and equipment retirement for international teams looking for bilingual technical support in Korea, with local coordination and a clear handover to your remote engineers.</p>
            <div className="home-hero-actions"><Action href="/contact/">Get a quote</Action><Action href="#services" className="btn-outline-light">See services</Action></div>
          </div>
          <dl className="home-facts blueprint"><BlueprintCorners />{[
            ["Coverage", siteConfig.coverage.en || "Seoul · Gyeonggi · Incheon. Site coverage confirmed with your quote."],
            ["Response", siteConfig.commitments.emergency.en || "Planned and urgent requests. Dispatch windows and any contracted cover require confirmation."],
            ["Invoicing", siteConfig.paymentTerms.en || "Invoice currency and payment terms pending confirmation."],
            ["Start", siteConfig.commitments.start.en || "Availability and site access agreed before scheduling."],
          ].map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </Container>
      </section>
      <div className="home-trust"><Container><ul>{["Business details pending confirmation", "Project-based quotations", "English & Korean", "Local site coordination", "Remote-team support", "Documented handover"].map((item) => <li key={item}>{item}</li>)}</ul></Container></div>
      <section id="services" className="home-section bg-paper" aria-labelledby="services-title"><Container>
        <SectionHeading eyebrow="Services" id="services-title">Four ways to work with us</SectionHeading>
        <div className="home-services">{services.map((service) => <article key={service.href} className="home-service-card blueprint"><BlueprintCorners />
          <h3><Link href={service.href}>{service.title}</Link></h3><p>{service.description}</p>
          <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
          <Link className="home-text-link" href={service.href}>{service.link} <span aria-hidden="true">→</span></Link>
        </article>)}</div>
        <p className="home-also">Also: <Link href="/vendors/">For IT vendors and MSPs</Link></p>
      </Container></section>
      <section className="home-worldwide" aria-labelledby="worldwide-title"><Container>
        <SectionHeading eyebrow="Worldwide to Korea" id="worldwide-title">Your team can be anywhere.<br />Ours is on site in Korea.</SectionHeading>
        <p className="home-worldwide-copy">Bring your service desk and local site requirements together. Coordinate the task, access arrangements and English-language handover with one clearly defined scope.</p>
        <WorldMap />
        <dl className="home-metrics blueprint"><BlueprintCorners />{[[siteConfig.statistics.engineers.en || "—", siteConfig.statistics.engineers.en ? "field engineers" : "engineer count pending"], [siteConfig.statistics.response.en || "—", siteConfig.statistics.response.en ? "response window" : "response window to be agreed"], [siteConfig.statistics.contract.en || "—", siteConfig.statistics.contract.en ? "contract coverage" : "contract coverage to be agreed"], [siteConfig.statistics.quote.en || "On request", "quote and availability"]].map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>
      </Container></section>
      <section className="home-section bg-white" aria-labelledby="field-title"><Container>
        <SectionHeading eyebrow="From the field" id="field-title">Real jobs, photographed at close-out</SectionHeading>
        <div className="home-photo-grid">{photos.map((photo) => {
          const src = photo.env?.startsWith("/images/projects/") && !photo.env.includes("..") && !photo.env.includes("?") ? photo.env : undefined;
          return <figure key={photo.key} className="blueprint"><BlueprintCorners /><div className="home-photo-frame">
            {src ? <Image src={src} alt={photo.alt} fill sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1151px) calc((100vw - 96px) / 3), 350px" /> : <div className="home-photo-placeholder" role="img" aria-label={`${photo.label}: photograph pending`}><ImageOff size={28} strokeWidth={1} aria-hidden="true" /><span>{photo.label}</span><small>Approved photograph pending</small></div>}
          </div><figcaption>{photo.caption}</figcaption></figure>;
        })}</div>
        <p className="home-case-link"><Link className="home-text-link" href="/work/">Read the case notes <span aria-hidden="true">→</span></Link></p>
      </Container></section>
      <section className="home-section bg-paper" aria-labelledby="benefits-title"><Container>
        <SectionHeading id="benefits-title">{companyText("Why international teams choose Kuro Tech","en")}</SectionHeading>
        <div className="home-benefits">{benefits.map((benefit) => <div key={benefit.title}><h3>{benefit.title}</h3><p>{benefit.text}</p></div>)}</div>
      </Container></section>
      <section className="home-section bg-white" aria-labelledby="process-title"><Container>
        <SectionHeading id="process-title">How it works</SectionHeading>
        <ol className="home-process">{steps.map((step, i) => <li className="blueprint" key={step.title}><BlueprintCorners /><span className="home-step-number" aria-hidden="true">0{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </Container></section>
      <section className="home-cta" aria-labelledby="quote-title"><OutlineWord onRed /><Container className="home-cta-inner">
        <div><h2 id="quote-title">Need hands in Korea this week?</h2><p>Tell us the task and the location. Let’s agree the next steps.</p></div>
        <div className="home-cta-actions"><Action href="/contact/" className="btn home-btn-white">Get a quote</Action>{siteConfig.whatsappUrl ? <a className="btn-outline-light blueprint" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer"><BlueprintCorners />WhatsApp<span className="sr-only"> (new tab)</span></a> : <span className="btn-outline-light blueprint home-pending-action" aria-disabled="true" title="Approved WhatsApp destination pending"><BlueprintCorners />WhatsApp<span className="sr-only"> — contact destination pending</span></span>}</div>
      </Container></section>
    </div>
  </SiteShell>;
}
