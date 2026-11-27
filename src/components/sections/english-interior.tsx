import { SiteShell } from "@/components/layout/site-shell";
import { PageHero, RelatedLinks, ContactCTA } from "@/components/ui/reference-ui";
import { englishContent, type EnglishSlug } from "@/content/english-pages";
import { caseNotes } from "@/content/cases";
import { FieldServicesPage, VendorsPage, KoreaITDeskPage, DecommissioningPage, GPUDeploymentPage, AIEngineeringPage } from "@/components/sections/service-pages";
import { WorkIndex, CaseStudy } from "@/components/sections/work-pages";
import { AboutPage, ContactPage, CapabilityPage, PrivacyPage } from "@/components/sections/company-pages";

const related: Partial<Record<EnglishSlug, readonly (readonly [string,string])[]>> = {
  "field-services":[["GPU deployment","/gpu-data-center-deployment/"],["Decommissioning","/decommissioning/"],["Case: Catalyst 9300 stack, Seoul","/work/catalyst-9300-stack-seoul/"],["Korea IT Desk","/korea-it-desk/"]],
  vendors:[["Field Services","/field-services/"],["GPU deployment","/gpu-data-center-deployment/"],["Work","/work/"]],
  "gpu-data-center-deployment":[["Field Services","/field-services/"],["For IT vendors","/vendors/"],["Work","/work/"]],
  "korea-it-desk":[["Field Services","/field-services/"],["Decommissioning","/decommissioning/"],["Work","/work/"]],
  decommissioning:[["Case: server decommission, Gyeonggi","/work/server-decommission-gyeonggi/"],["Field Services","/field-services/"],["GPU deployment","/gpu-data-center-deployment/"]],
  work:[["Field Services","/field-services/"],["Decommissioning","/decommissioning/"]],
  "ai-engineering":[["Work","/work/"],["Field Services","/field-services/"]],
};
const ctaTitles: Partial<Record<EnglishSlug,string>> = { "field-services":"Need hands in Korea this week?",vendors:"Need engineers in Korea for your pool?","korea-it-desk":"Seoul office, no local IT?",decommissioning:"Retiring equipment in Korea?","gpu-data-center-deployment":"Deploying GPU racks in Korea?","ai-engineering":"Have a Korean customer and no engineer in-country?" };
const ctaText: Partial<Record<EnglishSlug,string>> = { vendors:"Send your onboarding requirements and expected locations. Timing and availability will be confirmed before dispatch.","gpu-data-center-deployment":"Send the BOM, the site and the dates. We will confirm scope, availability and quote timing for your project.","ai-engineering":"Tell us the product, customer environment and timeline. Scope, availability and quote timing are pending confirmation." };

export function EnglishInterior({ slug }: { slug: EnglishSlug }) {
  const content = englishContent[slug];
  const note = caseNotes.find(note=>note.slug===slug);
  let body;
  switch(slug) {
    case "field-services": body=<FieldServicesPage />;break;
    case "vendors":body=<VendorsPage />;break;
    case "korea-it-desk":body=<KoreaITDeskPage />;break;
    case "decommissioning":body=<DecommissioningPage />;break;
    case "gpu-data-center-deployment":body=<GPUDeploymentPage />;break;
    case "ai-engineering":body=<AIEngineeringPage />;break;
    case "work":body=<WorkIndex />;break;
    case "about":body=<AboutPage />;break;
    case "contact":body=<ContactPage />;break;
    case "capability-statement":body=<CapabilityPage />;break;
    case "privacy":body=<PrivacyPage />;break;
    default:body=note ? <CaseStudy note={note} /> : null;
  }
  const links = related[slug] || (note ? [[note.gallery==="narrow" ? "Decommissioning":"Field Services",note.gallery==="narrow" ? "/decommissioning/":"/field-services/"],["Work","/work/"],["For IT vendors","/vendors/"]] as const : undefined);
  const showCTA = !["contact","privacy","capability-statement"].includes(slug);
  return <SiteShell locale="en" currentSlug={slug} footerVariant="english"><div className={`english-interior ref-page-${slug.replaceAll("/","-")}`}>
    {slug!=="capability-statement" && <PageHero eyebrow={content.eyebrow} title={content.title} lead={"lead" in content ? content.lead : undefined} />}
    {body}{links && <RelatedLinks links={links} />}{showCTA && <ContactCTA title={ctaTitles[slug]} text={ctaText[slug]} />}
  </div></SiteShell>;
}
