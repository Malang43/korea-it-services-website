import Link from "next/link";
import { caseNotes, type CaseNote } from "@/content/cases";
import { SectionBand, PhotoFigure, PhotoGallery, ResponsiveTable } from "@/components/ui/reference-ui";
import { BlueprintCorners } from "@/components/ui/blueprint-corners";

export function WorkIndex() {
  return <SectionBand title="Selected engagements"><div className="ref-work-grid">{caseNotes.map(note=><article className="ref-work-card blueprint" key={note.slug}><BlueprintCorners />
    <PhotoFigure photo={note.image} hideCaption /><p className="eyebrow">{note.category}</p><h3><Link href={`/${note.slug}/`}>{note.title}</Link></h3><p>{note.summary}</p><Link className="ref-text-link" href={`/${note.slug}/`}>Read the case →</Link>
  </article>)}</div></SectionBand>;
}
export function CaseStudy({ note }: { note: CaseNote }) {
  return <><SectionBand><article className="ref-case-body"><ResponsiveTable caption={`${note.title}: reference facts`} columns={["Item","Detail"]} rows={note.facts} />
    {note.sections.map(([title,text])=><section key={title}><h2>{title}</h2><p>{text}</p></section>)}<p className="ref-result">{note.result}</p>
  </article></SectionBand><SectionBand title="Photos from the job" tone="white"><PhotoGallery photos={note.photos} layout={note.gallery} /></SectionBand></>;
}
