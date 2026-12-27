'use client';
import {useState,type ReactNode} from 'react';
import dynamic from 'next/dynamic';
import type {Locale} from '@/types/site';
const EngineerDirectoryDialog=dynamic(()=>import('./engineer-directory-dialog'));

/** Hydrate the controls, while leaving the supplied server-rendered cards static. */
export function EngineerSectionFrame({locale,children,empty}:{locale:Locale;children:ReactNode;empty:ReactNode}){
 const [directory,setDirectory]=useState(false);
 return <section className="ep-engineers ep-section mc-featured" id="engineers" onClick={event=>{
  const button=(event.target as Element).closest<HTMLButtonElement>('button[data-engineer-action]');
  if(!button||!event.currentTarget.contains(button))return;
  if(button.dataset.engineerAction==='directory')setDirectory(true);
 }}>{children}{directory&&<EngineerDirectoryDialog locale={locale} empty={empty} onClose={()=>setDirectory(false)}/>}</section>;
}
