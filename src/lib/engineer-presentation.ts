import type {Engineer} from './engineers';
import {engineerCv,approvedValue,approvedValues,type EngineerCv} from './engineer-cv';
import summaries from '@/content/engineer-mini-cv.json';
export interface EngineerPresentation { engineer:Engineer; summary:{en:string[];ko:string[]}; cv:EngineerCv }
/** One public projection for cards, directory, popup and standalone CV. Never serialize unapproved extensions. */
export function engineerPresentation(engineer:Engineer):EngineerPresentation {
 const source=engineerCv[engineer.id],cv:EngineerCv={};
 const fact=<T,>(value:T)=>({verified:true,publicationApproved:true,value});
 for(const language of ['English','Korean'] as const){const value=approvedValue(source?.proficiency?.[language]);if(value){cv.proficiency??={};cv.proficiency[language]=fact(value);}}
 cv.languageQualifications=approvedValues(source?.languageQualifications).map(fact);
 cv.experience=approvedValues(source?.experience).map(fact);cv.projects=approvedValues(source?.projects).map(fact);
 cv.technologies=approvedValues(source?.technologies).map(fact);cv.qualifications=approvedValues(source?.qualifications).map(fact);cv.skillGroups=approvedValues(source?.skillGroups).map(fact);
 const summary=(summaries as Record<string,{en:string[];ko:string[]}>)[engineer.id]||{en:[engineer.summary||engineer.title],ko:[engineer.summaryKo||engineer.titleKo||engineer.title]};
 return {engineer,summary,cv};
}
