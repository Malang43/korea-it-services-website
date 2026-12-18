/** One topic is a single record containing both translations. */
export const publicationSchedule={timeZone:'Asia/Seoul',publicationTime:'09:00',weekdays:[2,5],strategy:'daily-30-then-tue-fri' as const,initialDays:30};
const dayMs=86_400_000;
export function explicitInstant(value:string):number{
 const instant=Date.parse(value);
 if(!/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/i.test(value)||!Number.isFinite(instant)||new Date(value.slice(0,10)+'T00:00:00Z').toISOString().slice(0,10)!==value.slice(0,10))throw new Error('Supply a valid ISO instant with an explicit time zone');
 return instant;
}
/** Release is exclusive; owner-approved earliest activation is inclusive. Never backdate. */
export function publicationDatesAfter(releaseAt:string,count=30,activationNotBefore=releaseAt):string[]{
 const released=explicitInstant(releaseAt),activation=explicitInstant(activationNotBefore);
 if(!Number.isInteger(count)||count<1||count>1000)throw new Error('Choose one to one thousand publication slots');
 // Seoul 09:00 is UTC midnight; Korea does not observe daylight saving.
 let cursor=Math.ceil(Math.max(released,activation)/dayMs)*dayMs;
 if(cursor<=released)cursor+=dayMs;
 const dates:string[]=[];
 while(dates.length<count){if(dates.length<publicationSchedule.initialDays||publicationSchedule.weekdays.includes(new Date(cursor).getUTCDay()))dates.push(new Date(cursor).toISOString());cursor+=dayMs;}
 return dates;
}
export function launchPhaseAt(firstPublishAt:string,instant=Date.now()):'pending'|'daily'|'twice-weekly'{
 const first=explicitInstant(firstPublishAt);return instant<first?'pending':instant<first+publicationSchedule.initialDays*dayMs?'daily':'twice-weekly';
}
