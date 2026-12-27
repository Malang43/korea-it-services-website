import Image from "next/image";
import {Star,BriefcaseBusiness,UserRound} from "lucide-react";
import type {Locale} from "@/types/site";
import type {ServiceProfile} from "@/lib/platform-catalog";
export function ProfileReputation({profile:p,locale}:{profile:ServiceProfile;locale:Locale}){
  const ko=locale==='ko';
  if(!p.review&&p.completedAssignments===undefined)return null;
  return <div className="mc-reputation">{p.review?<div className="mc-rating"><span className="mc-stars" aria-hidden="true">{[1,2,3,4,5].map(n=><Star key={n} size={13} fill={n<=Math.round(p.review!.average)?'currentColor':'none'}/>)}</span><strong>{p.review.average.toFixed(1)}</strong><span>({p.review.count} {ko?'확인된 후기':'verified reviews'})</span></div>:null}{p.completedAssignments!==undefined&&<p><BriefcaseBusiness size={13}/>{p.completedAssignments} {ko?'확인된 완료 업무':'verified completed orders'}</p>}</div>;
}
export function Portrait({profile:p,detail=false}:{profile:ServiceProfile;detail?:boolean}){
  return <div className={detail?'mc-detail-photo':'mc-engineer-photo'}>{p.photo?<Image src={p.photo} alt={p.displayName||p.title.en} fill sizes={detail?'180px':'104px'} loading="lazy"/>:<UserRound size={54} aria-hidden="true"/>}</div>;
}
