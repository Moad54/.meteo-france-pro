import crypto from "crypto";
import { cookies } from "next/headers";

/**
 * Session administrateur — cookie signé côté serveur (HMAC-SHA256),
 * distinct du jeton d'accès client : un code d'accès abonné ne donne
 * JAMAIS accès à l'administration. Le code d'accès administrateur est
 * ADMIN_SECRET (variable d'environnement, jamais dans le code ni dans
 * le JavaScript exposé). Sans ACCESS_TOKEN_SECRET, aucune session
 * n'est émise ni acceptée.
 */
export const ADMIN_COOKIE = "mfp_admin";
const MAX_AGE = 12 * 3600; // 12 heures
type AdminPayload = { v: 1; role: "admin"; iat: number; exp: number };

const secret = () => process.env.ACCESS_TOKEN_SECRET || "";
export const adminConfigured = () =>
  (process.env.ADMIN_SECRET || "").length > 0 && secret().length >= 16;

const b64u = (b: Buffer) => b.toString("base64url");
const sign = (data: string) =>
  b64u(crypto.createHmac("sha256", secret()).update("admin:" + data).digest());

export function constantTimeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function issueAdminSession(): { token: string; maxAge: number } | null {
  if (!adminConfigured()) return null;
  const now = Math.floor(Date.now() / 1000);
  const payload: AdminPayload = { v: 1, role: "admin", iat: now, exp: now + MAX_AGE };
  const body = b64u(Buffer.from(JSON.stringify(payload)));
  return { token: body + "." + sign(body), maxAge: MAX_AGE };
}

export function verifyAdminSession(token: string | undefined | null): boolean {
  if (!token || !adminConfigured()) return false;
  const [body, sig] = token.split(".");
  if (!body || !sig) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(body));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString()) as AdminPayload;
    return p.v === 1 && p.role === "admin" && p.exp >= Math.floor(Date.now() / 1000);
  } catch { return false; }
}

/** L'administrateur est-il connecté ? (composants serveur) */
export function isAdmin(): boolean {
  return verifyAdminSession(cookies().get(ADMIN_COOKIE)?.value);
}
