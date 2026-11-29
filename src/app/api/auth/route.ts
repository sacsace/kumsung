import { NextResponse } from "next/server";
import {
  checkAdminPassword,
  clearSessionCookieOptions,
  createSessionToken,
  isAuthenticated,
  sessionCookieOptions,
} from "@/lib/auth";

export async function GET() {
  return NextResponse.json({ authenticated: await isAuthenticated() });
}

export async function POST(request: Request) {
  const token = createSessionToken();
  if (!token) {
    return NextResponse.json({ error: "Admin session is not configured" }, { status: 503 });
  }
  const body = await request.json().catch(() => ({}));
  const password = typeof body?.password === "string" ? body.password : "";

  if (!(await checkAdminPassword(password))) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookieOptions(token));
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(clearSessionCookieOptions());
  return response;
}
