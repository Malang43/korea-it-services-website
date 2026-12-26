'use client';
import {platformServices} from '@/lib/platform-catalog';
import type {Locale} from '@/types/site';
import ServicePanel from './enterprise-service-panel';
export default function ServiceDialog({id,locale,onClose}:{id:string;locale:Locale;onClose:()=>void}){
 const service=platformServices.find(item=>item.id===id);
 return service?<ServicePanel service={service} locale={locale} onClose={onClose}/>:null;
}
