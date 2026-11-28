import { notFound } from "next/navigation";
import { KoreatechPage } from "@/components/koreatech/website";
import { pageMetadata } from "@/lib/metadata";
import { getPage,staticPageParams } from "@/lib/routes";
type Props={params:Promise<{slug:string[]}>};
export const dynamicParams=false;
export const generateStaticParams=staticPageParams;
export async function generateMetadata({params}:Props){const p=getPage((await params).slug.join("/"));if(!p)notFound();return pageMetadata(p,"ko");}
export default async function Interior({params}:Props){const p=getPage((await params).slug.join("/"));if(!p)notFound();return <KoreatechPage locale="ko" slug={p.slug}/>;}
