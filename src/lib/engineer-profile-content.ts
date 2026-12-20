import type { Engineer } from './engineers';
import type { Locale } from '@/types/site';
import { engineerProjectScope } from '@/content/engineer-project-scope';
import { regions } from './coverage';
import { approvedValue, engineerCv, proficiencyLabels } from './engineer-cv';
import { engineerSeoDescriptions } from '@/content/engineer-seo';

/** Day-level source revision for sitemap lastmod; not a verified ProfilePage DateTime. */
export const engineerContentModified = '2026-12-17';
export function engineerRegion(engineer: Engineer, locale: Locale) {
  return engineer.regions.map(region => regions.find(r => r[0] === region)?.[locale === 'ko' ? 1 : 0] || region).join(', ');
}
export function engineerLanguages(engineer: Engineer, locale: Locale) {
  return engineer.languages.map(language => {
    const level = approvedValue(engineerCv[engineer.id]?.proficiency?.[language as 'English' | 'Korean']);
    const label = locale === 'ko' ? ({ English: '영어', Korean: '한국어' }[language] || language) : language;
    return label + (level ? ` — ${proficiencyLabels[level][locale]}` : '');
  }).join(', ');
}
export function engineerProfileMetadata(engineer: Engineer, locale: Locale) {
  const scope = engineerProjectScope[engineer.id], city = engineerRegion(engineer, locale);
  const focus = scope?.focus[locale] || (locale === 'ko' ? engineer.titleKo || engineer.title : engineer.title);
  const title = locale === 'ko'
    ? `${engineer.displayName} | ${city} ${focus}`
    : `${engineer.displayName} | ${focus} in ${city}, Korea`;
  const description = engineerSeoDescriptions[engineer.id]?.[locale]
    || (locale === 'ko' ? engineer.summaryKo || engineer.titleKo || engineer.title : engineer.summary || engineer.title);
  return {title,description};
}
