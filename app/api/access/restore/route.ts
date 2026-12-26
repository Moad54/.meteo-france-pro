import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, verifyAccessToken, tierName } from "../../../../lib/access";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  const { code } = await req.json().catch(() => ({}));
  const access = verifyAccessToken(typeof code === "string" ? code.trim() : "");
  if (!access) return NextResponse.json({ error: "Code d'accès invalide ou expiré." }, { status: 401 });
  const res = NextResponse.json({ ok: true, plan: tierName(access.tier), expires: access.exp });
  res.cookies.set(ACCESS_COOKIE, String(code).trim(), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax",
    path: "/", maxAge: Math.max(0, access.exp - Math.floor(Date.now() / 1000)),
  });
  return res;
}
