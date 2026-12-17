import { publicIndexing } from "@/lib/indexing";
export async function GET() {
  const key=process.env.INDEXNOW_KEY;
  if (!publicIndexing || process.env.INDEXNOW_ENABLED !== "true" || !key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) return new Response("Not found",{status:404});
  return new Response(key,{headers:{"Content-Type":"text/plain; charset=utf-8","X-Robots-Tag":"noindex","Cache-Control":"public, max-age=300"}});
}
