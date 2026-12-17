import { localizedSkill, type ServiceProfile } from "./platform-catalog";
import {featuredEngineerId} from './engineers';

export interface EngineerFilters {
  region: string; level: string; category: string; query: string;
  language: string; premium: boolean; ceiling: string;
  sort: "specialization" | "price-asc" | "price-desc" | "rating" | "orders";
}
const searchable=(p:ServiceProfile)=>[p.displayName,p.title.en,p.title.ko,...p.skills,...p.skills.map(s=>localizedSkill(s,"ko"))].join(" ").toLowerCase();
export function filterAndSortEngineers(profiles: readonly ServiceProfile[], f: EngineerFilters): ServiceProfile[] {
  const query=f.query.trim().toLowerCase(), budget=Number(f.ceiling);
  const result=profiles.filter(p=>p.kind==="engineer" &&
    (!f.region||p.region===f.region)&&(!f.level||p.level===f.level)&&
    (!f.category||p.category===f.category)&&(!f.language||p.languages?.includes(f.language))&&
    (!f.premium||p.premium)&&(!f.ceiling||(Number.isFinite(budget)&&budget>=0&&p.hourly<=budget))&&
    (!query||searchable(p).includes(query)));
  const relevance=(p:ServiceProfile)=>query?query.split(/\s+/).reduce((n,t)=>n+(p.skills.join(" ").toLowerCase().includes(t)?2:0)+(p.title.en.toLowerCase().includes(t)||p.title.ko.includes(t)?1:0),0):0;
  return result.sort((a,b)=>{
    let order=0;
    if(f.sort==="price-asc")order=a.hourly-b.hourly;
    if(f.sort==="price-desc")order=b.hourly-a.hourly;
    if(f.sort==="rating")order=(b.review?.average??-1)-(a.review?.average??-1);
    if(f.sort==="orders")order=(b.completedAssignments??-1)-(a.completedAssignments??-1);
    if(f.sort==="specialization")order=relevance(b)-relevance(a);
    return order||(f.sort==='specialization'?Number(b.id===featuredEngineerId)-Number(a.id===featuredEngineerId):0)||(a.displayName||"").localeCompare(b.displayName||"");
  });
}
