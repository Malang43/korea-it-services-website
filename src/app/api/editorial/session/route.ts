import { adminEnabled,editorialCookie,newAdminSession,sameOrigin,smallJson,validAdminSecret } from '@/lib/editorial-auth';
export const runtime='nodejs';
const headers={'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'};
export async function POST(request:Request){
  if(!adminEnabled())return Response.json({error:'Management is disabled'},{status:503,headers});
  if(!sameOrigin(request))return Response.json({error:'Invalid origin'},{status:403,headers});
  try{
    const body=await smallJson(request);
    if(typeof body.secret!=='string'||!validAdminSecret(body.secret))return Response.json({error:'Invalid administrator key'},{status:401,headers});
    const secure=!['localhost','127.0.0.1'].includes(new URL(request.url).hostname);
    return Response.json({ok:true},{headers:{...headers,'Set-Cookie':`${editorialCookie}=${newAdminSession()}; Path=/; HttpOnly; SameSite=Strict; Max-Age=28800${secure?'; Secure':''}`}});
  }catch{return Response.json({error:'Invalid request'},{status:400,headers});}
}
export async function DELETE(request:Request){
  if(!sameOrigin(request))return new Response(null,{status:403,headers});
  const secure=!['localhost','127.0.0.1'].includes(new URL(request.url).hostname);
  return Response.json({ok:true},{headers:{...headers,'Set-Cookie':`${editorialCookie}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure?'; Secure':''}`}});
}
