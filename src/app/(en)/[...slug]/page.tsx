import { notFound } from "next/navigation";
import { EnglishInterior } from "@/components/sections/english-interior";
import { englishMetadata, englishStructuredData } from "@/lib/english-metadata";
import { getPage, staticPageParams } from "@/lib/routes";
import "@/app/english-pages.css";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = staticPageParams;

export async function generateMetadata({ params }: Props) {
  const page = getPage((await params).slug.join("/"));
  if (!page || page.slug === "") notFound();
  return englishMetadata(page.slug);
}

export default async function EnglishPage({ params }: Props) {
  const page = getPage((await params).slug.join("/"));
  if (!page || page.slug === "") notFound();
  const jsonld = englishStructuredData(page.slug);
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonld).replace(/</g,"\\u003c")}} /><EnglishInterior slug={page.slug} /></>;
}
