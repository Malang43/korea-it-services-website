import { createHmac, timingSafeEqual } from 'node:crypto';
export const editorialCookie='oit_editor';
export function adminEnabled(){return process.env.BLOG_ADMIN_ENABLED==='true'&&(process.env.BLOG_ADMIN_SECRET||'').length>=32;}
function equal(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
export function validAdminSecret(value:string){return adminEnabled()&&equal(value,process.env.BLOG_ADMIN_SECRET!);}
function signature(value:string){return createHmac('sha256',process.env.BLOG_ADMIN_SECRET||'disabled').update(value).digest('hex');}
export function newAdminSession(now=Date.now()){const expiry=String(now+8*60*60*1000);return `${expiry}.${signature(expiry)}`;}
export function validAdminSession(value:string,now=Date.now()){
  if(!adminEnabled())return false;
  const [expiry,mac,...extra]=value.split('.');return !extra.length&&/^\d+$/.test(expiry||'')&&Number(expiry)>now&&Number(expiry)<=now+8*60*60*1000&&equal(mac||'',signature(expiry));
}
export function sessionFrom(request:Request){const value=request.headers.get('cookie')?.split(';').map(c=>c.trim()).find(c=>c.startsWith(`${editorialCookie}=`))?.slice(editorialCookie.length+1)||'';return validAdminSession(value);}
export function sameOrigin(request:Request){
  const actual=new URL(request.url),origin=request.headers.get('origin');
  const expected=process.env.BLOG_ADMIN_ORIGIN||process.env.NEXT_PUBLIC_SITE_URL;
  // Hosted writes must match the configured public origin. Local preview also accepts loopback.
  return !!origin&&(origin===expected||(['localhost','127.0.0.1'].includes(actual.hostname)&&origin===actual.origin));
}
export async function smallJson(request:Request,maxBytes=500_000):Promise<Record<string,unknown>>{
  if(!request.headers.get('content-type')?.startsWith('application/json'))throw new Error('JSON required');
  const reader=request.body?.getReader();if(!reader)throw new Error('Body required');
  const chunks:Uint8Array[]=[];let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>maxBytes){await reader.cancel();throw new Error('Body too large');}chunks.push(value);}
  const value=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Object required');return value;
}
