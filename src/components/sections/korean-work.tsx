import Link from "next/link";
import { SectionBand,ResponsiveTable } from "@/components/ui/reference-ui";
import { KoreanGallery } from "@/components/ui/korean-ui";
import { BlueprintCorners } from "@/components/ui/blueprint-corners";
import { koreanCases } from "@/content/korean-work";
import { koreanPages } from "@/content/korean";
export function KoreanWork(){return <SectionBand title="주요 사례"><div className="ref-work-grid">{koreanCases.map(note=><article className="ref-work-card blueprint" key={note.slug}><BlueprintCorners/><KoreanGallery photos={[{...note.photo,ratio:"landscape"}]} layout="stack" hideCaption/><p className="eyebrow">{note.category}</p><h3><Link href={`/ko/${note.slug}/`}>{koreanPages[note.slug].title}</Link></h3><p>{koreanPages[note.slug].lead}</p><Link className="ref-text-link" href={`/ko/${note.slug}/`}>사례 보기 →</Link></article>)}</div></SectionBand>;}
export function KoreanCase({note}:{note:typeof koreanCases[number]}){return <><SectionBand><article className="ref-case-body"><ResponsiveTable caption={`${koreanPages[note.slug].title} · 참고 기록`} columns={["항목","내용"]} rows={note.rows}/>{note.sections.map(([title,text])=><section key={title}><h2>{title}</h2><p>{text}</p></section>)}<p className="ref-result">{note.result}</p></article></SectionBand><SectionBand title="현장 사진" tone="white"><KoreanGallery photos={note.photos} layout={note.gallery}/></SectionBand></>;}
