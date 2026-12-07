import { createContactHandlers } from "@/lib/contact-server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;
function handlers() {
  return createContactHandlers({
    ...process.env,
    CONTACT_PRODUCTION_BUILD: process.env.CONTACT_PRODUCTION_BUILD,
  });
}
export async function GET(request: Request) {
  return handlers().GET(request);
}
export async function POST(request: Request) {
  return handlers().POST(request);
}
