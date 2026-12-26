import type {Locale} from '@/types/site';
import {publishedEngineers} from '@/lib/engineers';
import {KoreaCoverageClient} from './korea-coverage-client';
export {regions} from '@/lib/coverage';
export interface CoverageEngineer {id:string;displayName:string;title:string;titleKo?:string;regions:string[]}
const engineers:CoverageEngineer[]=publishedEngineers.filter(e=>e.locationConfirmed).map(({id,displayName,title,titleKo,regions})=>({id,displayName,title,titleKo,regions}));
/** Send only the approved fields needed by city selection, not entire CV records. */
export function KoreaCoverage({locale}:{locale:Locale}){
 return <KoreaCoverageClient locale={locale} engineers={engineers}/>;
}
