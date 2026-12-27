'use client';
import {useEffect,useRef,useState} from 'react';
import type {Map as CoverageMap,GeoJSONSource,Popup} from 'maplibre-gl';
import type * as GeoJSON from 'geojson';
import cities from '@/data/service-map-cities.json';
import {regions} from '@/lib/coverage';
import type {Locale} from '@/types/site';
import type {CoverageEngineer} from './korea-coverage';
const geography:GeoJSON.FeatureCollection={type:'FeatureCollection',features:[
 ['South Korea','대한민국',128.0,37.85],['Jeju Island','제주도',126.73,33.29],
 ['Yellow Sea','황해',125.65,35.75],['East Sea','동해',130.05,37.15],['Korea Strait','대한해협',128.55,33.92],
].map(([labelEn,labelKo,lon,lat])=>({type:'Feature',geometry:{type:'Point',coordinates:[Number(lon),Number(lat)]},properties:{labelEn,labelKo}}))};

export function GeographicMap({locale,siteLocale,selected,focusRequest,overviewRequest,onSelect,confirmedCities,engineers}:{locale:Locale;siteLocale:Locale;selected:string;focusRequest:number;overviewRequest:number;onSelect:(city:string)=>void;confirmedCities:readonly string[];engineers:readonly CoverageEngineer[]}){
 const host=useRef<HTMLDivElement>(null),map=useRef<CoverageMap|null>(null),popup=useRef<Popup|null>(null);
 const latest=useRef({locale,selected,onSelect,confirmedCities,engineers,siteLocale});
 const runtime=useRef<typeof import('./map-runtime')|null>(null);
 const [status,setStatus]=useState<'waiting'|'loading'|'ready'|'error'>('waiting');
 useEffect(()=>{latest.current={locale,selected,onSelect,confirmedCities,engineers,siteLocale};},[locale,selected,onSelect,confirmedCities,engineers,siteLocale]);
 useEffect(()=>{
  const element=host.current;if(!element)return;
  let disposed=false,resize:ResizeObserver|undefined;
  const abort=new AbortController();
  const observer=new IntersectionObserver(async entries=>{
   if(!entries.some(e=>e.isIntersecting))return;observer.disconnect();setStatus('loading');
   try{
    const library=await import('./map-runtime');if(disposed)return;runtime.current=library;
    library.setWorkerCount(1);
    library.setWorkerUrl('/maps/maplibre-gl-worker-6.23.1.mjs');
    const response=await fetch('https://tiles.openfreemap.org/styles/positron',{signal:abort.signal});
    if(!response.ok)throw Error('Vector map unavailable');
    const style=library.simplifyCoverageStyle(await response.json(),latest.current.locale);
    if(disposed)return;
    const instance=new library.Map({container:element,style,bounds:[[125.45,32.85],[130.75,38.6]],fitBoundsOptions:{padding:32},maxBounds:[[123.5,31.5],[133.5,40.5]],minZoom:5,maxZoom:14,dragRotate:false,pitchWithRotate:false,scrollZoom:false,attributionControl:{compact:false},renderWorldCopies:false});
    map.current=instance;instance.touchZoomRotate.disableRotation();
    instance.addControl(new library.NavigationControl({showCompass:false}),'top-right');
    instance.on('error',()=>{if(!disposed)setStatus('error');});
    instance.on('load',()=>{
     if(disposed)return;
     instance.addSource('coverage-cities',{type:'geojson',data:cityData(latest.current.selected,latest.current.confirmedCities),cluster:true,clusterRadius:30,clusterMaxZoom:10,clusterProperties:{selectedCount:['+',['case',['get','selected'],1,0]],capitalCount:['+',['case',['get','capitalArea'],1,0]],centralCount:['+',['case',['get','centralArea'],1,0]]}});
     instance.addLayer({id:'coverage-clusters',type:'circle',source:'coverage-cities',filter:['has','point_count'],paint:{'circle-radius':17,'circle-color':'#e7f0fc','circle-stroke-width':3,'circle-stroke-color':['case',['>', ['get','selectedCount'],0],'#174376','#5c82ae']}});
     instance.addLayer({id:'coverage-cluster-count',type:'symbol',source:'coverage-cities',filter:['has','point_count'],layout:{'text-field':['to-string',['get','point_count']],'text-font':['Noto Sans Regular'],'text-size':14},paint:{'text-color':'#174376'}});
     instance.addLayer({id:'coverage-cluster-label',type:'symbol',source:'coverage-cities',filter:['has','point_count'],layout:{'text-field':library.clusterCaption(latest.current.locale),'text-font':['Noto Sans Regular'],'text-size':12,'text-variable-anchor':['bottom','top','left','right'],'text-radial-offset':2.1,'text-padding':7},paint:{'text-color':'#173959','text-halo-color':'#ffffff','text-halo-width':2}});
     instance.addLayer({id:'coverage-points',type:'circle',source:'coverage-cities',filter:['!', ['has','point_count']],paint:{'circle-radius':['case',['get','selected'],10,7],'circle-color':['case',['get','confirmed'],'#1564b5','#ffffff'],'circle-stroke-color':'#174d83','circle-stroke-width':['case',['get','selected'],4,2]}});
     instance.addLayer({id:'coverage-city-labels',type:'symbol',source:'coverage-cities',filter:['!', ['has','point_count']],layout:{'text-field':['get',latest.current.locale==='ko'?'labelKo':'labelEn'],'text-font':['Noto Sans Regular'],'text-size':13,'text-variable-anchor':['top','bottom','left','right'],'text-radial-offset':1.25,'text-padding':8,'text-allow-overlap':false},paint:{'text-color':'#173959','text-halo-color':'#ffffff','text-halo-width':2}});
     instance.addSource('coverage-geography',{type:'geojson',data:geography});
     instance.addLayer({id:'coverage-geography-labels',type:'symbol',source:'coverage-geography',layout:{'text-field':['get',latest.current.locale==='ko'?'labelKo':'labelEn'],'text-font':['Noto Sans Regular'],'text-size':12,'text-padding':12,'text-letter-spacing':.08},paint:{'text-color':'#596e7c','text-halo-color':'#f5f8fa','text-halo-width':2}});
     instance.on('click','coverage-clusters',async event=>{
      const feature=event.features?.[0];if(!feature||feature.geometry.type!=='Point')return;
      const source=instance.getSource('coverage-cities') as GeoJSONSource;
      const zoom=await source.getClusterExpansionZoom(Number(feature.properties?.cluster_id));
      if(!disposed)instance.easeTo({center:feature.geometry.coordinates as [number,number],zoom:Math.min(zoom+1,12),duration:window.matchMedia('(prefers-reduced-motion:reduce)').matches?0:250});
     });
     instance.on('click','coverage-points',event=>{const city=event.features?.[0]?.properties?.city;if(typeof city==='string')latest.current.onSelect(city);});
     for(const layer of ['coverage-clusters','coverage-points']){instance.on('mouseenter',layer,()=>{instance.getCanvas().style.cursor='pointer';});instance.on('mouseleave',layer,()=>{instance.getCanvas().style.cursor='';});}
     setStatus('ready');
    });
    resize=new ResizeObserver(()=>instance.resize());resize.observe(element);
   }catch{if(!disposed)setStatus('error');}
  },{rootMargin:'160px'});
  observer.observe(element);
  return()=>{disposed=true;abort.abort();observer.disconnect();resize?.disconnect();popup.current?.remove();map.current?.remove();map.current=null;};
 },[]);
 useEffect(()=>{
  if(overviewRequest&&map.current&&status==='ready'){popup.current?.remove();map.current.fitBounds([[125.45,32.85],[130.75,38.6]],{padding:32,duration:0});}
 },[overviewRequest,status]);
 useEffect(()=>{
  const instance=map.current;if(!instance||status!=='ready'||!runtime.current)return;
  runtime.current.setCoverageLanguage(instance,locale);
  instance.getCanvas().setAttribute('aria-label',locale==='ko'?'대한민국 서비스 지역 지도. 방향키로 이동하고 더하기와 빼기로 확대 및 축소합니다.':'South Korea coverage map. Use arrow keys to pan and plus or minus to zoom.');
  instance.getContainer().querySelector<HTMLButtonElement>('.maplibregl-ctrl-zoom-in')?.setAttribute('aria-label',locale==='ko'?'지도 확대':'Zoom in');
  instance.getContainer().querySelector<HTMLButtonElement>('.maplibregl-ctrl-zoom-out')?.setAttribute('aria-label',locale==='ko'?'지도 축소':'Zoom out');
  (instance.getSource('coverage-cities') as GeoJSONSource).setData(cityData(selected,confirmedCities));
  if(!focusRequest)return;
  const city=selected==='Gyeonggi-do'?'Suwon':selected,point=cities[city as keyof typeof cities];
  popup.current?.remove();if(!point)return;
  const ko=locale==='ko',label=regions.find(r=>r[0]===selected)?.[ko?1:0]||selected;
  const content=document.createElement('div'),heading=document.createElement('h3');heading.textContent=label;content.append(heading);
  const note=document.createElement('p');note.textContent=confirmedCities.includes(selected)?(ko?'확인된 엔지니어 서비스 지역':'Confirmed engineer service area'):(ko?'요청 기반 지원 · 가용 여부 확인 필요':'Request-based coverage · subject to availability');content.append(note);
  const links=document.createElement('ul');
  for(const engineer of engineers.filter(e=>e.regions.includes(selected))){const item=document.createElement('li'),link=document.createElement('a');link.href=`${siteLocale==='ko'?'/ko':''}/engineers/${engineer.id}/`;link.textContent=`${engineer.displayName} — ${ko?engineer.titleKo||engineer.title:engineer.title}`;item.append(link);links.append(item);}content.append(links);
  const booking=document.createElement('a');booking.href=`${siteLocale==='ko'?'/ko':''}/book-engineer/?city=${encodeURIComponent(selected)}`;booking.textContent=ko?'엔지니어 예약':'Book an engineer';booking.className='geo-popup-booking';content.append(booking);
  instance.easeTo({center:[point.lon,point.lat],zoom:Math.max(instance.getZoom(),9.5),duration:window.matchMedia('(prefers-reduced-motion:reduce)').matches?0:250});
  popup.current=new runtime.current.Popup({closeButton:true,focusAfterOpen:false,maxWidth:'270px',offset:16}).setLngLat([point.lon,point.lat]).setDOMContent(content).addTo(instance);
  popup.current.getElement().querySelector('button')?.setAttribute('aria-label',ko?'팝업 닫기':'Close popup');
 },[locale,selected,focusRequest,status,confirmedCities,engineers,siteLocale]);
 return <><div ref={host} className="geo-map geo-vector-map" role="region" lang={locale} data-map-language={locale} data-map-status={status} aria-label={locale==='ko'?'대한민국 서비스 지역 지도':'South Korea service coverage map'}/><p className="geo-status" role="status">{status==='error'?(locale==='ko'?'지도를 불러올 수 없습니다. 지역 목록에서 엔지니어를 확인하세요.':'The map could not load. Use the location list to find engineers.'):status==='waiting'||status==='loading'?(locale==='ko'?'서비스 지역 지도를 불러오는 중입니다.':'Loading the service coverage map.'):(locale==='ko'?'숫자는 묶인 도시 수입니다. 선택하여 확대하거나 지역 목록을 이용하세요.':'Numbers group nearby cities. Select to zoom, or choose a location below.')}</p></>;
}
function cityData(selected:string,confirmedCities:readonly string[]):GeoJSON.FeatureCollection{
 return {type:'FeatureCollection',features:Object.entries(cities).map(([city,point])=>({type:'Feature',geometry:{type:'Point',coordinates:[point.lon,point.lat]},properties:{city,labelEn:city,labelKo:regions.find(r=>r[0]===city)?.[1]||city,confirmed:confirmedCities.includes(city),selected:city===(selected==='Gyeonggi-do'?'Suwon':selected),capitalArea:['Seoul','Incheon','Suwon','Pyeongtaek'].includes(city),centralArea:['Daejeon','Sejong'].includes(city)}}))};
}
