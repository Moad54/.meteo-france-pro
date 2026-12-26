import crypto from "crypto";
import { cookies } from "next/headers";

/**
 * Accès bibliothèque payante — jeton signé côté serveur (HMAC-SHA256).
 * Émis UNIQUEMENT après capture PayPal vérifiée (voir capture-order).
 * Requiert ACCESS_TOKEN_SECRET (variable d'environnement, jamais dans le code).
 * Sans ce secret, aucun jeton n'est émis ni accepté : pas de fausse sécurité.
 */
export const ACCESS_COOKIE = "mfp_access";
export type AccessPayload = { v: 1; plan: string; tier: number; iat: number; exp: number; cid: string; items?: string[] };

const secret = () => process.env.ACCESS_TOKEN_SECRET || "";
export const accessConfigured = () => secret().length >= 16;

const b64u = (b: Buffer) => b.toString("base64url");
function sign(data: string) {
  return b64u(crypto.createHmac("sha256", secret()).update(data).digest());
}

export function issueAccessToken(plan: string, tier: number, captureId: string, days = 31): string | null {
  if (!accessConfigured()) return null;
  const now = Math.floor(Date.now() / 1000);
  const payload: AccessPayload = { v: 1, plan, tier, iat: now, exp: now + days * 86400, cid: captureId };
  const body = b64u(Buffer.from(JSON.stringify(payload)));
  return body + "." + sign(body);
}

export function verifyAccessToken(token: string | undefined | null): AccessPayload | null {
  if (!token || !accessConfigured()) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = sign(body);
  const a = Buffer.from(sig), b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString()) as AccessPayload;
    if (p.v !== 1 || typeof p.tier !== "number" || p.exp < Math.floor(Date.now() / 1000)) return null;
    return p;
  } catch { return null; }
}

/** Accès du visiteur courant (composants serveur). */
export function currentAccess(): AccessPayload | null {
  return verifyAccessToken(cookies().get(ACCESS_COOKIE)?.value);
}

export const tierName = (t: number) => (t >= 3 ? "PRO MAX" : t === 2 ? "PRO" : "NORMAL");

/** Jeton limité aux PDF achetés à l'unité (émis par l'admin après vérification du paiement). */
export function issueItemToken(items: string[], txn: string, days = 365): string | null {
  if (!accessConfigured() || !items.length) return null;
  const now = Math.floor(Date.now() / 1000);
  const payload: AccessPayload = { v: 1, plan: "PDF", tier: 0, iat: now, exp: now + days * 86400, cid: txn, items };
  const body = b64u(Buffer.from(JSON.stringify(payload)));
  return body + "." + sign(body);
}
export const hasItem = (a: AccessPayload | null, id: string) => !!a?.items?.includes(id);
