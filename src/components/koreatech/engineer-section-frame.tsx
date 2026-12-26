'use client';
import {useRef,useState,type ReactNode} from 'react';
import dynamic from 'next/dynamic';
import type {Locale} from '@/types/site';
const EngineerDirectoryDialog=dynamic(()=>import('./engineer-directory-dialog'));

/** Hydrate the controls, while leaving the supplied server-rendered cards static. */
export function EngineerSectionFrame({locale,children,empty}:{locale:Locale;children:ReactNode;empty:ReactNode}){
 const root=useRef<HTMLElement>(null),[directory,setDirectory]=useState(false);
 const move=(direction:number)=>{const carousel=root.current?.querySelector<HTMLElement>('.ep-engineer-carousel');carousel?.scrollBy({left:direction*carousel.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});};
 return <section ref={root} className="ep-engineers ep-section mc-featured" id="engineers" onClick={event=>{
  const button=(event.target as Element).closest<HTMLButtonElement>('button[data-engineer-action]');
  if(!button||!event.currentTarget.contains(button))return;
  if(button.dataset.engineerAction==='directory')setDirectory(true);
  else move(button.dataset.engineerAction==='previous'?-1:1);
 }} onKeyDown={event=>{
  if((event.target as Element).matches('.ep-engineer-carousel')&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();move(event.key==='ArrowRight'?1:-1);}
 }}>{children}{directory&&<EngineerDirectoryDialog locale={locale} empty={empty} onClose={()=>setDirectory(false)}/>}</section>;
}
