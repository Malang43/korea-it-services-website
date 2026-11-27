import { businessFacts as configuredFacts } from "@/lib/business-content";
import Link from "next/link";
import Image from "next/image";
import { companyText, siteConfig, phoneHref } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { BlueprintCorners } from "@/components/ui/blueprint-corners";
import { SectionBand, Checklist, ResponsiveTable, DocumentLinks } from "@/components/ui/reference-ui";
import { PrintButton } from "@/components/ui/print-button";
import { QuoteForm } from "@/components/forms/quote-form";
import { privacySections } from "@/content/privacy";

function businessFacts() { return configuredFacts("en"); }
export function AboutPage() {
  return <><SectionBand tone="white"><div className="ref-about-grid"><div className="ref-about-copy"><p>{companyText("Kuro Tech\u2019s documented service focus is practical on-site support for international teams working in Korea: racks, switches, office device rollouts, data-centre installations and equipment retirement. The objective is to connect remote engineering teams with clearly scoped local technical work.","en")}</p><p>The operating entity, registration, founding date and business location remain pending verification. English-language coordination, local site requirements and handover records should be agreed for each engagement; response promises and staffing numbers are not confirmed.</p><h2>Founder</h2><p className="ref-founder">{siteConfig.biography.en || "Founder identity, education, professional background and experience are pending approval. The reference includes a personal biography here, but those personal facts have not been adopted as verified company information."}</p></div><div className="ref-about-facts"><h2 className="eyebrow">Facts</h2><ResponsiveTable facts caption="Company facts — verification pending" columns={["Item","Detail"]} rows={businessFacts()} /></div></div></SectionBand>
    <SectionBand title="Where we are going"><p className="ref-paragraph">The reference sets out a staged direction: a dependable local delivery team, wider site coverage and a clear point of contact for international customers. The cards below describe that direction, rather than confirmed staffing or expansion commitments.</p><div className="ref-roadmap">{[
      ["Today","A team that delivers","Match field-service skills to each assignment and maintain clear scope, updates and handover. Current engineer numbers and availability remain pending verification."],
      ["Next","Coverage without gaps","Develop site coverage and dispatch arrangements around customer needs. Nationwide staffing and any round-the-clock contract cover require confirmation."],
      ["Goal","The name for Korea","Provide a clear local technical point of contact for international teams. Growth plans and future regional coverage remain subject to business approval."],
    ].map(([label,title,text])=><div className="blueprint" key={label}><BlueprintCorners /><p className="eyebrow">{label}</p><h3>{title}</h3><p>{text}</p></div>)}</div></SectionBand>
    <SectionBand title="Credentials & compliance" tone="white"><Checklist items={siteConfig.credentials.en ? [siteConfig.credentials.en] : ["Training and professional credentials — verification pending","Certification status and completion dates — approval pending","Vendor onboarding documents and references — approved records pending"]} /><DocumentLinks includePage /></SectionBand>
  </>;
}
function ContactMethods() {
  return <aside className="ref-contact-methods" aria-label="Other ways to reach us"><h2 className="eyebrow">Other ways to reach us</h2><ul>
    <li>{siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : "Approved email pending"}</li>
    <li>{siteConfig.phone ? <a href={phoneHref(siteConfig.phone)}>{siteConfig.phone}</a> : "Approved phone pending"}</li>
    <li>{siteConfig.whatsappUrl ? <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp (new tab)</a> : "WhatsApp destination pending"}</li>
    <li>{siteConfig.linkedinUrl ? <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn (new tab)</a> : "LinkedIn destination pending"}</li>
  </ul><div className="ref-qr">{siteConfig.qrPath ? <Image src={siteConfig.qrPath} width={128} height={128} alt="Contact QR code" /> : <div className="ref-qr-placeholder" role="img" aria-label="Contact QR image pending">QR asset pending</div>}<p className="ref-small">Approved QR destination and artwork pending.</p></div>
    <p className="ref-small">{siteConfig.hours.en || "Operating hours and after-hours availability pending confirmation."}</p><p className="ref-small">{siteConfig.address.en || "Verified street address, city and postal address pending approval."}</p>
    <div className="ref-emergency">Emergency dispatch: the approved contact number, availability and response commitment are pending confirmation. This preview does not accept urgent requests.</div>
  </aside>;
}
export function ContactPage() { return <SectionBand tone="white"><div className="ref-contact-grid"><QuoteForm /><ContactMethods /></div></SectionBand>; }
export function CapabilityPage() {
  return <div className="ref-document-wrap"><Container><div className="ref-actions ref-document-actions">{siteConfig.capabilityPath.en ? <a className="btn-outline" href={siteConfig.capabilityPath.en}>Capability statement (PDF)</a> : <span className="btn-outline ref-disabled" aria-disabled="true" title="Approved PDF pending">Capability statement (PDF)<span className="sr-only"> — asset pending</span></span>}<PrintButton /></div>
    <article className="ref-document"><p className="document-draft">DRAFT - business details and publication approval pending. Not an approved company document.</p><header className="ref-document-header"><div><p className="eyebrow">{companyText("Kuro Tech \u00b7 Seoul, Republic of Korea","en")}</p><h1>Capability Statement</h1></div><div className="ref-document-logo">{siteConfig.logoPath ? <Image src={siteConfig.logoPath} width={80} height={80} alt="Kuro Tech" /> : <span>LOGO<br />pending</span>}</div></header>
      <section className="ref-document-section"><h2>Overview</h2><p>{companyText("Kuro Tech\u2019s documented service scope covers on-site field deployment, smart hands, office IT, data-centre builds and decommissioning for international teams in Korea. Legal identity, operating coverage, credentials and commercial commitments remain pending business approval.","en")}</p></section>
      <div className="ref-document-grid"><section><h2>Core capabilities</h2><ul>{["Network hardware installation and swaps: switches, routers, firewalls and access points","Rack and stack, cabling, patching and labelling","Desktop/laptop deployment, imaging and IMAC","Data-centre remote hands and parts replacement","Decommissioning and ITAD scope, with approved data-handling and disposal procedures","GPU data-centre installations: racks, transceivers and fibre","Recurring office IT support"].map(t=><li key={t}>{t}</li>)}</ul></section><section><h2>Differentiators</h2><ul>{["English-language reporting and local coordination","Work-order scope and handover requirements agreed in advance","Photographs and serial records included in the agreed close-out","Response times and contract coverage pending confirmation","Engineer credentials, team size and availability pending verification","Registration and invoicing details pending approval"].map(t=><li key={t}>{t}</li>)}</ul></section></div>
      <div className="ref-document-grid"><section><h2>Company data</h2><dl>{businessFacts().map(([k,v])=><div key={k} className="contents"><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section><section><h2>Contact</h2><p>Representative identity pending approval</p><p className="ref-small-gap">{siteConfig.email || "Approved email pending"}</p><p>{siteConfig.phone || "Approved phone pending"}</p><Link className="ref-text-link" href="/contact/">Contact and quote request →</Link><p className="ref-small-gap">{siteConfig.address.en || "Verified business address pending approval"}</p></section></div>
    </article></Container></div>;
}
export function PrivacyPage() { return <SectionBand tone="white"><article className="ref-privacy">{privacySections.map(section=><section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map(text=><p key={text}>{companyText(text)}</p>)}</section>)}<Link className="ref-text-link" href="/contact/">Contact</Link></article></SectionBand>; }
