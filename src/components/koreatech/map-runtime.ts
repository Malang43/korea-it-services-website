// Both renderer and stylesheet stay in the deferred map chunk.
import 'maplibre-gl/dist/maplibre-gl.css';
import type {ExpressionSpecification, FilterSpecification, Map as CoverageMap, StyleSpecification} from 'maplibre-gl';
export {Map, NavigationControl, Popup, setWorkerCount, setWorkerUrl} from 'maplibre-gl';
import type {Locale} from '@/types/site';
import type * as GeoJSON from 'geojson';

export const languageField=(language:Locale):ExpressionSpecification=>language==='ko'
 ? ['coalesce',['get','name:ko'],['get','name:nonlatin'],['get','name'],'']
 : ['coalesce',['get','name:en'],['get','name:latin'],''];
export const clusterCaption=(language:Locale):ExpressionSpecification=>['case',['>', ['get','capitalCount'],0],language==='ko'?'수도권':'Seoul area',['>', ['get','centralCount'],0],language==='ko'?'대전·세종':'Daejeon · Sejong',language==='ko'?'인접 도시':'Nearby cities'];
const korea:GeoJSON.Polygon={type:'Polygon',coordinates:[[[125.2,32.7],[131.7,32.7],[131.7,38.7],[125.2,38.7],[125.2,32.7]]]};

/** Licensed vectors: remove competing labels, never translate fixed raster labels. */
export function simplifyCoverageStyle(original:StyleSpecification,language:Locale):StyleSpecification {
 const style=structuredClone(original);
 delete style.sources.ne2_shaded;
 delete style.sprite; // No POI/shield icons remain; avoid downloading the unused sprite atlas.
 style.layers=style.layers.filter(layer=>{
  const sourceLayer='source-layer' in layer?layer['source-layer']:undefined;
  return !['place','aerodrome_label','water_name'].includes(sourceLayer||'')&&!/railway|aeroway|building|shield|path/.test(layer.id);
 }).map(layer=>{
  if(layer.type==='background')layer.paint={...layer.paint,'background-color':'#f1f4f2'};
  if(layer.type==='fill'&&layer['source-layer']==='water')layer.paint={...layer.paint,'fill-color':'#dce9ef'};
  if(layer.type==='symbol'&&layer.layout?.['text-field']){
   layer.layout={...layer.layout,'text-field':languageField(language),'text-allow-overlap':false,'text-padding':8};
   layer.minzoom=Math.max(layer.minzoom||0,10);
   const within:FilterSpecification=['within',korea];
   layer.filter=within;
  }
  if(layer.type==='line'&&layer['source-layer']==='transportation')layer.minzoom=Math.max(layer.minzoom||0,9);
  return layer;
 });
 return style;
}
export function setCoverageLanguage(map:CoverageMap,language:Locale){
 for(const layer of map.getStyle().layers||[])if(layer.type==='symbol'&&layer.layout?.['text-field']){
  if(layer.id==='coverage-cluster-label')map.setLayoutProperty(layer.id,'text-field',clusterCaption(language));
  else if(layer.id==='coverage-city-labels'||layer.id==='coverage-geography-labels')map.setLayoutProperty(layer.id,'text-field',['get',language==='ko'?'labelKo':'labelEn']);
  else if(layer.id!=='coverage-cluster-count')map.setLayoutProperty(layer.id,'text-field',languageField(language));
 }
}
