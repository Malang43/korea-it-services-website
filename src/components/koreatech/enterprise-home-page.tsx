import "@/app/platform.css";
import "@/app/production-optimization.css";
import type { Locale } from "@/types/site";
import { pageGraph } from "@/lib/structured-data";
import { getPage } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";
import { EnterpriseHome } from "./enterprise-home";
export function EnterpriseHomePage({locale}:{locale:Locale}){
const page=getPage("")!,graph=pageGraph("",locale,page.title[locale],page.description[locale]);
const contacts={phone:siteConfig.phone,whatsappUrl:siteConfig.whatsappUrl,linkedinUrl:siteConfig.linkedinUrl,facebookUrl:siteConfig.facebookUrl};
return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,"\\u003c")}}/><EnterpriseHome locale={locale} contacts={contacts}/></>;
}
