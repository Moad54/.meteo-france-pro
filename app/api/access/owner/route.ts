import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, accessConfigured, issueAccessToken } from "../../../../lib/access";
export const runtime = "nodejs";

/**
 * Accès propriétaire : le détenteur du site entre avec ADMIN_SECRET
 * (variable d'environnement, jamais dans le code) et reçoit un accès
 * complet niveau 3 (PRO MAX) de 31 jours, renouvelable en ressaisissant
 * le secret. Comparaison en temps constant (hash SHA-256 des deux côtés).
 */
function constantTimeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export async function POST(req: NextRequest) {
  const adminSecret = process.env.ADMIN_SECRET || "";
  if (!adminSecret || !accessConfigured()) {
    const missing = [
      ...(!adminSecret ? ["ADMIN_SECRET"] : []),
      ...(!accessConfigured() ? ["ACCESS_TOKEN_SECRET"] : []),
    ].join(" et ");
    return NextResponse.json(
      { error: `Accès propriétaire non configuré : ${missing} manquant côté serveur (Vercel → Settings → Environment Variables).` },
      { status: 503 }
    );
  }
  const { secret } = await req.json().catch(() => ({}));
  const given = typeof secret === "string" ? secret : "";
  if (!given || !constantTimeEqual(given, adminSecret)) {
    return NextResponse.json({ error: "Secret propriétaire invalide." }, { status: 401 });
  }
  const token = issueAccessToken("PRO MAX", 3, "owner", 31);
  if (!token) {
    return NextResponse.json({ error: "Accès propriétaire non configuré côté serveur." }, { status: 503 });
  }
  const payload = JSON.parse(Buffer.from(token.split(".")[0], "base64url").toString());
  const res = NextResponse.json({ ok: true, plan: "PRO MAX", tier: 3, expires: payload.exp, code: token });
  res.cookies.set(ACCESS_COOKIE, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax",
    path: "/", maxAge: Math.max(0, payload.exp - Math.floor(Date.now() / 1000)),
  });
  return res;
}
