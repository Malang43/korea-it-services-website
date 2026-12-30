'use client';
import {useCallback,useEffect,useRef,useState,useSyncExternalStore}from'react';
import {ChevronLeft,ChevronRight,Pause,Play}from'lucide-react';
import type {Locale}from'@/types/site';
import {heroPhotographIds,infrastructurePhotographs}from'@/content/infrastructure-photographs';
import {InfrastructurePicture}from'./infrastructure-picture';
import {useEnterpriseMotion}from'./enterprise-motion';
const intervalMs=3000;
const subscribeMotion=(notify:()=>void)=>{const query=window.matchMedia('(prefers-reduced-motion: reduce)');query.addEventListener('change',notify);return()=>query.removeEventListener('change',notify);};
const motionSnapshot=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const subscribeVisibility=(notify:()=>void)=>{document.addEventListener('visibilitychange',notify);return()=>document.removeEventListener('visibilitychange',notify);};
const visibilitySnapshot=()=>document.hidden;
const serverReduced=()=>true,serverHidden=()=>false;
const subscribeTouch=(notify:()=>void)=>{const query=window.matchMedia('(pointer: coarse)');query.addEventListener('change',notify);return()=>query.removeEventListener('change',notify);};
const touchSnapshot=()=>window.matchMedia('(pointer: coarse)').matches;

export function HeroPhotographCarousel({locale}:{locale:Locale}){
 const ko=locale==='ko',t=(en:string,kr:string)=>ko?kr:en,root=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0),[previous,setPrevious]=useState(0),[visited,setVisited]=useState([0]),[loaded,setLoaded]=useState<number[]>([]),[pauseOverride,setUserPaused]=useState<boolean|null>(null),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false),[visible,setVisible]=useState(false);
 // Touch users opt into rotation: avoid unsolicited downloads and motion while reading.
 // Every approved photograph remains available through the same controls.
 const touch=useSyncExternalStore(subscribeTouch,touchSnapshot,serverHidden),userPaused=pauseOverride??touch;
 const reduced=useSyncExternalStore(subscribeMotion,motionSnapshot,serverReduced),hidden=useSyncExternalStore(subscribeVisibility,visibilitySnapshot,serverHidden),{paused:motionPaused}=useEnterpriseMotion();
 const displayed=loaded.includes(active)?active:previous;
 const running=!reduced&&!hidden&&!motionPaused&&!userPaused&&!hovered&&!focused&&visible&&loaded.includes(active);
 const requestSlide=useCallback((index:number)=>{setPrevious(displayed);setActive(index);setVisited(values=>values.includes(index)?values:[...values,index]);},[displayed]);
 useEffect(()=>{const element=root.current;if(!element)return;const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.15});observer.observe(element);return()=>observer.disconnect();},[]);
 useEffect(()=>{if(!running)return;const timer=window.setInterval(()=>requestSlide((active+1)%heroPhotographIds.length),intervalMs);return()=>window.clearInterval(timer);},[active,requestSlide,running]);
 const select=(index:number)=>requestSlide((index+heroPhotographIds.length)%heroPhotographIds.length);
 return <div ref={root} className="hero-photo-carousel" role="region" aria-roledescription={t('carousel','캐러셀')} aria-label={t('IT infrastructure photographs','IT 인프라 사진')} data-active-slide={active} data-rotation={running?'running':'paused'} data-interval={intervalMs}
  onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))setFocused(false);}}
  onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();select(active+(event.key==='ArrowRight'?1:-1));}}}>
  {heroPhotographIds.map((id,index)=>{const photo=infrastructurePhotographs[id];return <div key={id} data-photograph={id} className={`hero-photo-slide${displayed===index?' is-current':''}`} role="group" aria-roledescription={t('slide','슬라이드')} aria-label={`${index+1} / 5 — ${photo.title[locale]}`} aria-hidden={displayed!==index}>
   {visited.includes(index)&&<InfrastructurePicture photo={photo} locale={locale} priority={index===0} sizes="(max-width:760px) 100vw, 55vw" onLoad={()=>setLoaded(values=>values.includes(index)?values:[...values,index])} onError={()=>{setUserPaused(true);setActive(previous);}}/>}
  </div>;})}
  <div className="hero-photo-caption"><span>{infrastructurePhotographs[heroPhotographIds[displayed]].title[locale]}</span><small>{t('Field equipment & infrastructure','현장 장비 및 IT 인프라')}</small></div>
  <div className="hero-photo-controls">
   <button type="button" onClick={()=>select(active-1)} aria-label={t('Previous photograph','이전 사진')}><ChevronLeft size={18}/></button>
   <div className="hero-photo-indicators">{heroPhotographIds.map((id,index)=><button key={id} type="button" aria-label={t(`Show photograph ${index+1}: ${infrastructurePhotographs[id].title.en}`,`사진 ${index+1} 보기: ${infrastructurePhotographs[id].title.ko}`)} aria-current={displayed===index?'true':undefined} onClick={()=>select(index)}><span/></button>)}</div>
   <button type="button" onClick={()=>select(active+1)} aria-label={t('Next photograph','다음 사진')}><ChevronRight size={18}/></button>
   <button className="discreet-motion-control" type="button" disabled={reduced} aria-pressed={userPaused||reduced} onClick={()=>setUserPaused(!userPaused)} aria-label={reduced?t('Autoplay disabled for reduced motion','동작 줄이기 설정으로 자동 재생 꺼짐'):userPaused?t('Play slideshow','슬라이드쇼 재생'):t('Pause slideshow','슬라이드쇼 일시 정지')}>{userPaused||reduced?<Play size={16}/>:<Pause size={16}/>}</button>
  </div>
  <p className="sr-only" aria-live={running?'off':'polite'} aria-atomic="true">{t(`Photograph ${displayed+1} of 5: ${infrastructurePhotographs[heroPhotographIds[displayed]].title.en}`,`사진 ${displayed+1} / 5: ${infrastructurePhotographs[heroPhotographIds[displayed]].title.ko}`)}</p>
 </div>;
}
