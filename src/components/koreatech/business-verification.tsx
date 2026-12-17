import Image from 'next/image';
import {ArrowUpRight,Globe2,MessageSquareText,Link2} from 'lucide-react';
import type {Locale} from '@/types/site';
import {publicCompanyProfiles,pendingCompanyProfiles,platformLogoPaths} from '@/lib/external-authority';
import './mini-cv.css';
/** Platform identities only, never fabricated award/PRO/verification artwork. */
const platforms=[
 {name:'Google Business Profile',logo:platformLogoPaths['Google Business Profile'],width:40,height:40},
 {name:'Clutch',logo:platformLogoPaths.Clutch,width:140,height:40},
 {name:'GoodFirms',logo:platformLogoPaths.GoodFirms,width:141,height:21},
 {name:'TechBehemoths',logo:platformLogoPaths.TechBehemoths,width:150,height:40}
];
export function BusinessVerification({locale}:{locale:Locale}){
 const ko=locale==='ko';
 return <section className="ep-business-trust pro-trust-section" aria-label={ko?'비즈니스 플랫폼 프로필':'Business platform profiles'}><h3>{ko?'신뢰할 수 있는 비즈니스 플랫폼에서 만나보세요':'Find Us on Trusted Business Platforms'}</h3><ul className="pro-trust-grid">{platforms.map(platform=>{
 const url=publicCompanyProfiles.find(p=>p.name===platform.name)?.url||pendingCompanyProfiles[platform.name];
 const content=<><div className="pro-trust-logo">{platform.logo?<Image src={platform.logo} alt={`${platform.name} logo`} width={platform.width} height={platform.height} unoptimized/>:platform.name==='Clutch'?<MessageSquareText aria-hidden="true"/>:<Globe2 aria-hidden="true"/>}</div><span className="pro-trust-name">{platform.name}</span><span className="pro-trust-caption">{url?<><Link2 aria-hidden="true"/>{ko?'기업 프로필 보기':'View Profile'}<ArrowUpRight aria-hidden="true"/></>:<>{ko?'기업 프로필':'Business profile'}</>}</span></>;
 return <li key={platform.name}>{url?<a className="pro-trust-card" href={url} rel="noopener noreferrer">{content}</a>:<div className="pro-trust-card">{content}</div>}</li>;
 })}</ul></section>;
}
