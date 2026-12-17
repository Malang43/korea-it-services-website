/** Company identity URLs only. A review submission form is not a company profile. */
export const publicCompanyProfiles = [
  { name: "Clutch", url: "https://clutch.co/profile/onsite-it-support" },
  { name: "TechBehemoths", url: "https://techbehemoths.com/company/onsiteitdeskcom" },
] as const;

/** Add only the exact owner-confirmed public company URL, never a dashboard or review link. */
export const pendingCompanyProfiles:Readonly<Record<string,string>>={
 'Google Business Profile':'',
 'GoodFirms':''
};
/** Local public image paths only. Add authentic authorized artwork, never recreated badges. */
export const platformLogoPaths: Readonly<Record<string,string>> = {
 'Google Business Profile':'/images/platforms/google.png',
 'Clutch':'', // Configure /images/platforms/clutch.svg after receiving authorized artwork.
 'GoodFirms':'/images/platforms/goodfirms.svg',
 'TechBehemoths':'' // Configure /images/platforms/techbehemoths.svg after receiving authorized artwork.
};
export function companyProfileUrls(){return [...publicCompanyProfiles.map(p=>p.url),...Object.entries(pendingCompanyProfiles).flatMap(([name,value])=>{if(!value)return [];try{const url=new URL(value),hosts=name==='GoodFirms'?['goodfirms.co','www.goodfirms.co']:['google.com','www.google.com','maps.google.com','maps.app.goo.gl','g.page'];return url.protocol==='https:'&&!url.username&&!url.password&&hosts.includes(url.hostname)?[url.href]:[];}catch{return [];}})];}

export const customerReviewLinks = [
  { name: "Clutch", url: "https://review.clutch.co/review?provider_id=2792222" },
] as const;
