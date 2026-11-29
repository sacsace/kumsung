import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getContent, saveContent, type SiteContent } from "@/lib/content";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const content = await getContent();
  return NextResponse.json(content, { headers: { "Cache-Control": "private, no-store" } });
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as SiteContent | null;
  if (!body || ![body.ko, body.en].every(
    (locale) => typeof locale?.hero?.brand === "string" && Array.isArray(locale.performances),
  )) {
    return NextResponse.json({ error: "Invalid content" }, { status: 400 });
  }

  await saveContent(body);
  return NextResponse.json({ ok: true });
}
