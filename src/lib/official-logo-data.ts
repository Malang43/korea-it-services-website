import 'server-only';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
let logo:Promise<string>|undefined;
export function officialLogoData(){
 return logo??=readFile(join(process.cwd(),'public/images/brand/onsiteitdesk-logo.png')).then(bytes=>`data:image/png;base64,${bytes.toString('base64')}`);
}
