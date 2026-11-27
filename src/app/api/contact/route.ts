import { createContactHandlers } from "@/lib/contact-server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;
export async function GET(request: Request) { return createContactHandlers(process.env).GET(request); }
export async function POST(request: Request) { return createContactHandlers(process.env).POST(request); }
