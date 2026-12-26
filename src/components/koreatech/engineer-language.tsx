import type {Engineer} from '@/lib/engineers';
import type {Locale} from '@/types/site';
import {approvedValue,approvedValues,proficiencyLabels,engineerCv} from '@/lib/engineer-cv';
import type {EngineerPresentation} from '@/lib/engineer-presentation';
export function EngineerLanguage({engineer:e,locale,presentation,compact=false}:{engineer:Engineer;locale:Locale;presentation?:EngineerPresentation;compact?:boolean}) {
 const cv=presentation?.cv||engineerCv[e.id];
 const languages=[...e.languages].sort((a,b)=>Number(approvedValue(cv?.proficiency?.[b as 'English'|'Korean'])==='native')-Number(approvedValue(cv?.proficiency?.[a as 'English'|'Korean'])==='native'));
 return <div className={compact?'mc-language-top':'cv-language'}>{!compact&&<h3>{locale==='ko'?'업무 언어':'Working languages'}</h3>}<ul className="cv-chips">{languages.map(language=>{const level=approvedValue(cv?.proficiency?.[language as 'English'|'Korean']);return <li key={language} data-proficiency={level==='expert'?'advanced':level}>{locale==='ko'?({English:'영어',Korean:'한국어'}[language]||language):language}{level&&proficiencyLabels[level]?` — ${proficiencyLabels[level][locale]}`:''}</li>;})}</ul>{!compact&&approvedValues(cv?.languageQualifications).map(q=><p key={q.en}>{q[locale]}</p>)}</div>;
}
