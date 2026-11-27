import { siteConfig } from "@/lib/site-config";
import { ImageResponse } from "next/og";
import { englishContent, type EnglishSlug } from "@/content/english-pages";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(englishContent).map(slug=>({slug:slug.replaceAll("/","--")})); }
export async function GET(_request: Request, { params }: { params: Promise<{slug:string}> }) {
  const slug=(await params).slug.replaceAll("--","/") as EnglishSlug;
  const content=englishContent[slug];
  if(!content) return new Response("Not found",{status:404});
  return new ImageResponse(<div style={{display:"flex",flexDirection:"column",justifyContent:"center",width:"100%",height:"100%",background:"#111111",color:"white",padding:80,borderBottom:"12px solid #c92d24"}}><div style={{fontSize:24,color:"#ef382e",marginBottom:32}}>{siteConfig.name.toUpperCase()}</div><div style={{fontSize:56,lineHeight:1.12,fontWeight:700}}>{content.title}</div><div style={{fontSize:24,color:"#b8b8b8",marginTop:36}}>Technical services in Korea</div></div>,{width:1200,height:630});
}
