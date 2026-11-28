import { ImageResponse } from "next/og";
import { pages } from "@/lib/routes";
export const dynamic="force-static";
export const dynamicParams=false;
export function generateStaticParams(){return pages.flatMap(p=>["en","ko"].map(l=>({slug:`${l}--${p.slug.replaceAll("/","--")||"home"}`})));}
export async function GET(_request:Request,{params}:{params:Promise<{slug:string}>}){
 const value=(await params).slug;const locale=value.startsWith("ko--")?"ko":"en";const slug=value.slice(4).replaceAll("--","/");const p=pages.find(p=>p.slug===(slug==="home"?"":slug));if(!p)return new Response("Not found",{status:404});
 // Korean social labels are rendered as original local raster assets to preserve glyphs.
 if(locale==="ko"){const {readFile}=await import("node:fs/promises");const {join}=await import("node:path");const bytes=await readFile(join(process.cwd(),"public/images/social/ko",`${slug.replaceAll("/","--")}.png`));return new Response(bytes,{headers:{"Content-Type":"image/png","Cache-Control":"public, max-age=3600"}});}
 return new ImageResponse(<div style={{display:"flex",flexDirection:"column",justifyContent:"center",width:"100%",height:"100%",padding:80,background:"#0b1426",color:"#fff",borderBottom:"12px solid #06b6d4"}}><div style={{fontSize:25,color:"#67d6e7",marginBottom:45,letterSpacing:3}}>KOREATECH SERVICES</div><div style={{fontSize:60,lineHeight:1.15,fontWeight:700,maxWidth:1040}}>{p.title.en}</div><div style={{fontSize:24,color:"#b4c5dc",marginTop:45}}>Your Trusted IT Infrastructure Partner in South Korea</div></div>,{width:1200,height:630});
}
