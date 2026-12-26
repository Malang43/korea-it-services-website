"use client";

import {useEffect, useMemo, useRef, useState} from 'react';
import type {Map as LeafletMap, Marker} from 'leaflet';
import cities from '@/data/service-map-cities.json';
import {regions} from '@/lib/coverage';
import type {Locale} from '@/types/site';

export function GeographicMap({locale,selected,onSelect,confirmedCities}:{locale:Locale;selected:string;onSelect:(city:string)=>void;confirmedCities:readonly string[]}) {
  const confirmed=useMemo(()=>new Set(confirmedCities),[confirmedCities]);
  const host=useRef<HTMLDivElement>(null),map=useRef<LeafletMap|null>(null);
  const markers=useRef<Record<string,Marker>>({}),select=useRef(onSelect);
  const previousSelection=useRef(selected);
  const [status,setStatus]=useState<'loading'|'ready'|'error'>('loading');
  useEffect(()=>{select.current=onSelect;},[onSelect]);
  useEffect(()=>{
    const element=host.current;
    if(!element)return;
    let disposed=false;
    const observer=new IntersectionObserver(async entries=>{
      if(!entries.some(e=>e.isIntersecting))return;
      observer.disconnect();
      try {
        const L=await import('./map-runtime');
        if(disposed)return;
        const instance=L.map(element,{scrollWheelZoom:false,keyboard:true}).fitBounds([[33.1,125.8],[38.2,130]],{padding:[20,20]});
        map.current=instance;
        L.tileLayer(process.env.NEXT_PUBLIC_MAP_TILE_URL||'https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
          maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).on('tileerror',()=>{if(!disposed)setStatus('error');}).addTo(instance);
        for(const [city,point] of Object.entries(cities)) {
          const label=regions.find(r=>r[0]===city)?.[locale==='ko'?1:0]||city;
          const presence=confirmed.has(city);
          const marker=L.marker([point.lat,point.lon],{keyboard:true,title:`${label} · ${presence?(locale==='ko'?'확인된 프로필 도시':'Confirmed profile city'):(locale==='ko'?'프로젝트 요청':'Project requests')}`,icon:L.divIcon({className:'geo-marker',html:`<span class="geo-pin ${presence?'confirmed':'request'}"></span>`,iconSize:[44,44],iconAnchor:[22,22]})}).addTo(instance);
          marker.bindTooltip(`${city} · ${regions.find(r=>r[0]===city)?.[1]||city}`,{direction:'top'});
          marker.on('click',()=>select.current(city));
          markers.current[city]=marker;
        }
        setStatus('ready');
      } catch {if(!disposed)setStatus('error');}
    },{rootMargin:'200px'});
    observer.observe(element);
    return ()=>{disposed=true;observer.disconnect();map.current?.remove();map.current=null;markers.current={};};
  },[locale,confirmed]);
  useEffect(()=>{
    const active=selected==='Gyeonggi-do'?'Suwon':selected;
    const changed=previousSelection.current!==selected;
    previousSelection.current=selected;
    for(const [city,marker] of Object.entries(markers.current)) {
      const element=marker.getElement();
      element?.classList.toggle('selected',city===active);
      element?.setAttribute('aria-pressed',String(city===active));
      if(city===active){marker.openTooltip();if(changed)map.current?.panTo(marker.getLatLng(),{animate:false});}
    }
  },[selected,status]);
  return <><div ref={host} className="geo-map" role="region" aria-label={locale==='ko'?'대한민국 서비스 지역 지도':'South Korea service coverage map'}/><p className="geo-status" role="status">{status==='error'?(locale==='ko'?'지도 일부를 불러올 수 없습니다. 아래 지역 목록을 이용해 주세요.':'Some map content could not load. Use the location list below.'):(locale==='ko'?'지도: 방향키로 이동, +/−로 확대·축소. 지역 목록에서도 선택할 수 있습니다.':'Map: arrow keys to pan, +/− to zoom. You can also select from the location list.')}</p></>;
}
