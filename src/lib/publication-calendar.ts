/** Owner-approved publishing cadence. ISO weekdays use JavaScript's Sunday=0. */
export const publicationSchedule={timeZone:'Asia/Seoul',publicationTime:'09:00',weekdays:[2,5]};
/** First Tuesday/Friday 09:00 KST slot strictly after successful deployment. */
export function publicationDatesAfter(deploymentInstant:string,count=30):string[]{
 const instant=Date.parse(deploymentInstant);
 if(!/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(deploymentInstant)||!Number.isFinite(instant))throw new Error('Supply a successful deployment instant with an explicit time zone');
 if(!Number.isInteger(count)||count<1||count>1000)throw new Error('Choose one to one thousand publication slots');
 const seoul=new Date(instant+9*3600000),day=new Date(Date.UTC(seoul.getUTCFullYear(),seoul.getUTCMonth(),seoul.getUTCDate())),dates:string[]=[];
 while(dates.length<count){if(publicationSchedule.weekdays.includes(day.getUTCDay())&&day.getTime()>instant)dates.push(day.toISOString());day.setUTCDate(day.getUTCDate()+1);}
 return dates;
}
