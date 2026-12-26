import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, issueAccessToken } from "../../../../lib/access";
import {
  ADMIN_COOKIE, adminConfigured, constantTimeEqual, issueAdminSession,
} from "../../../../lib/admin-session";
export const runtime = "nodejs";

/**
 * Connexion administrateur : vérification du code côté serveur uniquement.
 * Code correct → session admin signée (cookie httpOnly) + accès bibliothèque
 * complet niveau 3, pour lire/télécharger tous les PDF sans paiement.
 */
export async function POST(req: NextRequest) {
  if (!adminConfigured()) {
    return NextResponse.json(
      { error: "Administration non configurée côté serveur (ADMIN_SECRET / ACCESS_TOKEN_SECRET manquant dans Vercel)." },
      { status: 503 }
    );
  }
  const { code } = await req.json().catch(() => ({}));
  const given = typeof code === "string" ? code : "";
  if (!given || !constantTimeEqual(given, process.env.ADMIN_SECRET || "")) {
    return NextResponse.json({ error: "Code administrateur invalide." }, { status: 401 });
  }
  const session = issueAdminSession();
  const access = issueAccessToken("PRO MAX", 3, "owner", 31);
  if (!session || !access) {
    return NextResponse.json({ error: "Administration non configurée côté serveur." }, { status: 503 });
  }
  const secure = process.env.NODE_ENV === "production";
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, session.token, {
    httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: session.maxAge,
  });
  res.cookies.set(ACCESS_COOKIE, access, {
    httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: 31 * 86400,
  });
  return res;
}
