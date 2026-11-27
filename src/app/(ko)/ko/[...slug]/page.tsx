import { notFound } from "next/navigation";
import { KoreanInterior } from "@/components/sections/korean-interior";
import { koreanMetadata,koreanStructuredData } from "@/lib/korean-metadata";
import { getPage, staticPageParams } from "@/lib/routes";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = staticPageParams;

export async function generateMetadata({ params }: Props) {
  const page = getPage((await params).slug.join("/"));
  if (!page || page.slug === "") notFound();
  return koreanMetadata(page.slug);
}

export default async function KoreanPage({ params }: Props) {
  const page = getPage((await params).slug.join("/"));
  if (!page || page.slug === "") notFound();
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(koreanStructuredData(page.slug)).replace(/</g,"\\u003c")}}/><KoreanInterior slug={page.slug}/></>;
}
