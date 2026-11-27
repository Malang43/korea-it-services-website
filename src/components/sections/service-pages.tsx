import { siteConfig } from "@/lib/site-config";
import Link from "next/link";
import { BlueprintCorners } from "@/components/ui/blueprint-corners";
import { SectionBand, Checklist, ResponsiveTable, Chips, ProcessSteps, FAQGrid, PhotoGallery, BlueprintLink, DocumentLinks, QuoteCaveat, type ProcessItem } from "@/components/ui/reference-ui";
import { fieldScope, fieldPricing, regions, fieldQuestions, vendorQuestions, decommissionScope, decommissionQuestions, gpuScope, gpuQuestions, deskScope, aiScope } from "@/content/english-pages";
import { projectMedia as media } from "@/content/project-media";

export function FieldServicesPage() {
  return <>
    <SectionBand title="Scope of work"><Checklist items={fieldScope} /></SectionBand>
    <SectionBand title="Response times" tone="white">
      <ResponsiveTable caption="Response times — all commitments pending confirmation" columns={["Service level","Response","Coverage"]} rows={[
        ["Scheduled",siteConfig.commitments.scheduled.en || "Agreed date and window","Seoul · Gyeonggi · Incheon · other sites on request"],
        ["Next business day",siteConfig.commitments.nextDay.en || "Target pending confirmation","Seoul · Gyeonggi · Incheon"],
        ["Emergency",siteConfig.commitments.emergency.en || "4-hour reference target; availability and commitment pending approval","Seoul"],
        ["24x7x4 contract",siteConfig.commitments.contract.en || "Round-the-clock reference category; no guarantee approved","By agreement, per site"],
      ]} />
      <div className="ref-medium-gap"><h2 className="ref-subheading">Coverage</h2><p className="ref-small-gap ref-paragraph ref-muted">{siteConfig.coverage.en || "The reference service area includes Seoul, Gyeonggi and Incheon, with other Korean cities considered by request. Exact travel charges, dispatch availability and the verified business base are pending confirmation."}</p></div>
      <div className="ref-medium-gap"><h3>Data-centre areas we cover</h3><Chips items={regions} /><p className="ref-small ref-small-gap">Reference coverage clusters; acceptance of a site and operator access must be confirmed. Work inside a cage or suite requires access arranged by the customer or colocation provider.</p></div>
    </SectionBand>
    <SectionBand title="How pricing works"><Checklist items={fieldPricing} /><QuoteCaveat /><div className="ref-medium-gap"><BlueprintLink href="/contact/">Get a quote</BlueprintLink></div></SectionBand>
    <SectionBand title="How every job closes" tone="white">
      <ProcessSteps numberedOnly items={[{text:"Before/after photographs of the rack, desk or room"},{text:"Serial numbers, MAC addresses and asset tags recorded"},{text:"Cables labelled at both ends"},{text:"Written report with time on site and follow-ups"},{text:siteConfig.commitments.reporting.en || "Delivery format and reporting deadline agreed in the work order"}]} />
      <div className="ref-report-grid"><div><CloseOutReport /><p className="ref-small ref-small-gap">Illustrative close-out report based on the audited structure. Sample identifiers are masked; publication of actual job records is pending approval.</p></div><PhotoGallery photos={[media.cabling,media.switch]} layout="stack" /></div>
      <div className="ref-large-gap"><h2 className="ref-subheading">For vendor managers</h2><p className="ref-small-gap ref-paragraph ref-muted">Agree your onboarding requirements, work-order format and close-out tooling before dispatch. Registration documents, identity checks, capability records, tax forms and references must be verified before an onboarding pack can be supplied.</p><Link className="ref-text-link" href="/vendors/">How we work with IT vendors and MSPs →</Link></div>
    </SectionBand>
    <FAQGrid items={fieldQuestions} />
  </>;
}
function CloseOutReport() {
  return <article className="ref-report blueprint"><BlueprintCorners /><div className="ref-report-title"><div><p className="eyebrow">Close-out report</p><h3>Switch stack replacement</h3></div><span className="ref-sample">Sample</span></div>
    <dl>{[["Site","Office comms room, Seoul — sample"],["Window","Evening change window; timing to be agreed"],["Remote lead","Client network team on the call"],["Report sent",siteConfig.commitments.reporting.en || "Delivery deadline pending agreement"]].map(([k,v])=><div className="contents" key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <p className="eyebrow ref-medium-gap">Work completed</p><ul>{["Old stack powered down and removed","Three switches racked with stack and power cables fitted","Uplinks and console cables labelled at both ends","Patch panels re-dressed","Stack and link checks completed with the remote team"].map(t=><li key={t}>{t}</li>)}</ul>
    <p className="eyebrow ref-small-gap">Assets</p><div className="ref-small-gap"><ResponsiveTable compact caption="Illustrative asset record" columns={["Position","Model","Serial","Status"]} rows={[["Unit 1","Catalyst 9300","Masked sample A","Sample"],["Unit 2","Catalyst 9300","Masked sample B","Sample"],["Unit 3","Catalyst 9300","Masked sample C","Sample"]]} /></div>
    <div className="ref-report-bottom"><p>Photos · Before, after, cable labels and serial plates. Approved attachments pending.</p><p>Follow-ups · Confirm outstanding tasks and equipment handover with the site contact.</p></div>
  </article>;
}
export function VendorsPage() {
  const items: ProcessItem[] = [
    {title:"Work order",text:"Email, your portal or the ticket thread: site, window, scope and contacts."},
    {title:"Confirmation",text:"Agree arrival time, scope, availability and access requirements before dispatch."},
    {title:"On site",text:"Coordinate live updates with the remote engineer and local site contact in the agreed tools."},
    {title:"Close-out",text:"Photos, serial records, labels and a short report, delivered in your agreed format."},
    {title:"Invoice",text:"Per-ticket or recurring billing arrangements and payment terms pending confirmation."},
  ];
  return <>
    <SectionBand title="How dispatch works"><ProcessSteps items={items} /></SectionBand>
    <SectionBand title="Coverage and response" tone="white"><p className="ref-paragraph">The audited service area covers Seoul, Gyeonggi and Incheon, with nationwide requests reviewed separately. Scheduled work, next-business-day visits, emergency response and contracted site cover require written confirmation. No response guarantee is approved in this preview.</p></SectionBand>
    <SectionBand title="Onboarding pack"><Checklist items={["Business registration certificate — verification pending","Brochure and capability statement — approved assets pending","Tax onboarding forms, including W-8BEN where applicable — pending review","References — approval pending","Mutual NDA and permitted customer documentation to be agreed"]} /><DocumentLinks /></SectionBand>
    <FAQGrid items={vendorQuestions} tone="white" />
  </>;
}
export function KoreaITDeskPage() {
  return <><SectionBand title="What is included"><Checklist items={deskScope} /></SectionBand>
    <SectionBand title="Plans" tone="white"><ResponsiveTable caption="Reference office support plans — entitlements pending approval" columns={["Plan","Office size","Visits"]} rows={[["Starter","Up to 10 staff","2 visits / month — pending"],["Office","11–30 staff","4 visits / month — pending"],["Branch","31–60 staff","Weekly visits — pending"]]} /><p className="ref-small ref-small-gap">These are the documented reference plan bands, not approved service commitments. Monthly fees, visit entitlements, hardware, licences, travel and larger-office or resident-engineer arrangements must be confirmed in a written quote.</p><QuoteCaveat /></SectionBand>
  </>;
}
export function DecommissioningPage() {
  return <><SectionBand title="Scope of work"><Checklist items={decommissionScope} /><p className="ref-small ref-small-gap">Data-erasure methods, disposal-provider licences, certificates and chain-of-custody procedures require approval before any job. No verified recycling partnership or standards certification is asserted by this preview.</p>
    <h3 className="ref-large-gap">Work examples</h3><div className="ref-small-gap"><PhotoGallery photos={[media.equipment,media.servers,media.rack].map(photo=>({...photo,ratio:"portrait"}))} /></div></SectionBand>
    <SectionBand title="How it is priced" tone="white"><p className="ref-paragraph">A site walk or asset list establishes the equipment, access and handling requirements. The quote should show engineer time, transport and any approved destruction or recycling costs as separate items.</p><QuoteCaveat /></SectionBand>
    <FAQGrid items={decommissionQuestions} />
  </>;
}
export function GPUDeploymentPage() {
  return <><SectionBand title="Scope of work"><Checklist items={gpuScope} /></SectionBand>
    <SectionBand title="How a deployment runs" tone="white"><ProcessSteps items={[
      {title:"BOM and SOW review",text:"Share the bill of materials, point-to-point plan and dates. Agree scope, exclusions and site requirements in writing."},
      {title:"Fixed price or day rates",text:"Choose a defined project scope or an agreed engineer-day arrangement, with payment milestones confirmed before work."},
      {title:"Crew on site",text:"Confirm the lead, crew skills and site access. Match resourcing and English-language reporting to the build schedule."},
      {title:"Handover and support",text:"Review the final report, inventory and walkthrough. Scope any customer validation or post-deployment support separately."},
    ]} /></SectionBand>
    <SectionBand title="How it is priced"><p className="ref-paragraph">GPU builds are scoped from the bill of materials and statement of work. Smaller installations and post-deployment support can be quoted by engineer day, with crew numbers and schedule agreed in advance.</p><QuoteCaveat /><h3 className="ref-medium-gap">Good to know</h3><ul className="ref-bullets ref-small-gap"><li>Power and cooling connections require appropriately qualified contractors. Coordinate their scope and sequence before deployment.</li><li>Confirm responsibility for supplied equipment, transceivers, cables, consumables, shortages and arrival checks in the statement of work.</li></ul></SectionBand>
    <FAQGrid items={gpuQuestions} tone="white" />
  </>;
}
export function AIEngineeringPage() {
  return <><SectionBand title="What a forward-deployed engineer does here"><Checklist items={aiScope} /></SectionBand>
    <SectionBand title="Engagement models" tone="white"><ResponsiveTable caption="Reference AI engagement models — timing and terms pending approval" columns={["Model","What it is"]} rows={[["By the day","Short pieces of work; minimum duration pending agreement"],["Embedded, 2 days a week","Reference schedule; monthly scope and availability to be agreed"],["Embedded, 3 days a week","Reference schedule; monthly scope and availability to be agreed"],["Fixed-scope pilot","Reference 2–4-week format; actual duration and quote pending"],["Discovery and architecture workshop","Workshop and written plan; timing to be agreed"]]} /><QuoteCaveat /></SectionBand>
    <SectionBand title="Stack"><Chips items={["Python","PyTorch","LangGraph / custom agents","Claude & OpenAI APIs","AWS (Bedrock, SageMaker, ECS, Lambda)","PostgreSQL / pgvector","FastAPI","Docker","Korean NLP & evaluation"]} />
      <div className="ref-profile"><div className="ref-profile-portrait"><PhotoGallery photos={[media.founder]} layout="stack" /></div><div><h2>Who you get</h2><p>{siteConfig.biography.en || "Founder identity, biography, qualifications and experience remain pending verification. The portrait is authorized for use. The reference includes an AI-engineer profile here; no personal credentials have been copied as approved company facts."}</p></div><div><h2>Demo</h2><p>The reference describes a Korean-document RAG agent with human escalation and a dashboard. An approved repository, demonstration and walkthrough are pending. No working demo is claimed or simulated here.</p></div></div>
    </SectionBand>
  </>;
}
