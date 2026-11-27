import { KoreanHomepage } from "@/components/sections/korean-home";
import { koreanMetadata,koreanStructuredData } from "@/lib/korean-metadata";

export const metadata = koreanMetadata("");

export default function KoreanHome() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(koreanStructuredData("")).replace(/</g,"\\u003c")}}/><KoreanHomepage/></>; }
