'use client';
import {useState,type ReactNode} from 'react';
import dynamic from 'next/dynamic';
import type {Locale} from '@/types/site';
const ServiceDialog=dynamic(()=>import('./service-dialog-loader'));

export function ServiceSectionFrame({locale,directory,children}:{locale:Locale;directory:boolean;children:ReactNode}){
 const [selected,setSelected]=useState<string|null>(null);
 return <><section className={`ep-services ep-section${directory?' ep-services-directory':''}`} id="services" onClick={event=>{
  const button=(event.target as Element).closest<HTMLButtonElement>('button[data-service-id]');
  if(button&&event.currentTarget.contains(button))setSelected(button.dataset.serviceId||null);
 }}>{children}</section>{selected&&<ServiceDialog id={selected} locale={locale} onClose={()=>setSelected(null)}/>}</>;
}
