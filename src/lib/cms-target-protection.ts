import 'server-only';
import targets from '../../cms/protected-targets.json';
/** Operational protection against accidental local/test writes, in addition to admin auth/RLS. */
export function assertProtectedCmsWriteAllowed(input:{url?:string;environment?:string;productionBuild?:string}){
 let hostname:string;
 try{hostname=new URL(input.url||'').hostname;}catch{throw new Error('Invalid CMS target; no write attempted');}
 if(targets.projects.some(project=>project.hostname===hostname)&&(input.environment!=='production'||input.productionBuild!=='true'))throw new Error('Production CMS writes require the accepted production build; local/development writes are disabled');
}
