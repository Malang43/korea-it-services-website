"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AsYouType, getCountries, getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/max";
import type { Locale } from "@/types/site";
export function InternationalPhone({name,value,onChange,locale,required=false,disabled=false,initialCountry="KR",onCountryChange}:{name:string;value:string;onChange:(value:string)=>void;locale:Locale;required?:boolean;disabled?:boolean;initialCountry?:CountryCode;onCountryChange?:(country:CountryCode)=>void}) {
 const id=useId(), input=useRef<HTMLInputElement>(null), ko=locale==="ko";
 const parsed=parsePhoneNumberFromString(value), [selectedCountry,setCountry]=useState<CountryCode>(parsed?.country||initialCountry), [open,setOpen]=useState(false), [search,setSearch]=useState("");
 const country=parsed?.country||selectedCountry;
 const names=useMemo(()=>new Intl.DisplayNames([locale],{type:"region"}),[locale]);
 const countries=useMemo(()=>getCountries().sort((a,b)=>(names.of(a)||a).localeCompare(names.of(b)||b,locale)),[locale,names]);
 const display=parsed?.country===country ? parsed.formatNational() : value;
 const valid=!value&&!required || !!parsed?.isValid();
 const message=ko?"선택한 국가의 올바른 전화번호를 입력하세요.":"Enter a valid phone number for the selected country.";
 useEffect(()=>{input.current?.setCustomValidity(valid?"":message);},[valid,message]);
 function change(text:string,c=country){const p=parsePhoneNumberFromString(text,{defaultCountry:c,extract:false}); if(text.trim().startsWith("+")&&p?.country){setCountry(p.country);onCountryChange?.(p.country);} onChange(p?.isValid()?p.number:text);input.current?.setCustomValidity(!text&&!required||p?.isValid()?"":message);}
 return <div className="premium-phone">
 <div className="premium-phone-row"><button type="button" className="premium-country-toggle" aria-expanded={open} aria-controls={id} aria-label={`${ko ? `${name} 국가 선택` : `${name} country selector`}: ${names.of(country)} +${getCountryCallingCode(country)}`} disabled={disabled} onClick={()=>setOpen(!open)}>{names.of(country)} +{getCountryCallingCode(country)} ▾</button>
 <input ref={input} aria-label={name==="whatsapp"?"WhatsApp":ko?"전화번호":"Phone number"} name={name+"-national"} type="tel" inputMode="tel" autoComplete="tel-national" required={required} disabled={disabled} value={display} maxLength={30} placeholder={ko?"전화번호":"Local phone number"} aria-describedby={id+"-hint"} onChange={e=>change(e.target.value)} onBlur={e=>{const p=parsePhoneNumberFromString(e.target.value,{defaultCountry:country,extract:false});if(p?.isValid())onChange(p.number);else if(e.target.value)onChange(new AsYouType(country).input(e.target.value));e.target.setCustomValidity(valid?"":message);}} />
 <input type="hidden" name={name} value={value}/></div>
 {open&&<div id={id} className="premium-country-panel" onKeyDown={e=>{if(e.key==="Escape"){setOpen(false);e.currentTarget.parentElement?.querySelector('button')?.focus();}}}>
 <input autoFocus aria-label={ko?"국가 검색":"Search countries"} placeholder={ko?"국가 또는 국가 코드 검색":"Search country or dialing code"} value={search} onChange={e=>setSearch(e.target.value)}/>
 <div className="premium-country-options">{countries.filter(c=>`${names.of(c)} ${c} +${getCountryCallingCode(c)}`.toLowerCase().includes(search.toLowerCase())).map(c=><button key={c} type="button" aria-pressed={country===c} onClick={()=>{setCountry(c);onCountryChange?.(c);setOpen(false);setSearch("");const national=parsePhoneNumberFromString(value)?.nationalNumber||value;change(national,c);input.current?.focus();}}>{names.of(c)} <span>+{getCountryCallingCode(c)}</span></button>)}</div></div>}
 <small id={id+"-hint"}>{value&&!valid?message:ko?"국가 코드는 자동으로 적용됩니다.":"Country code is applied automatically."}</small></div>;
}
