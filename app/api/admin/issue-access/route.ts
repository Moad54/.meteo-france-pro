import { NextRequest, NextResponse } from "next/server";
import { issueItemToken } from "../../../../lib/access";
import { ADMIN_COOKIE, verifyAdminSession } from "../../../../lib/admin-session";
export const runtime = "nodejs";
/** Admin uniquement : émet un code limité aux PDF achetés, après vérification manuelle du paiement PayPal. */
export async function POST(req: NextRequest) {
  if (!verifyAdminSession(req.cookies.get(ADMIN_COOKIE)?.value))
    return NextResponse.json({ error: "Session administrateur requise." }, { status: 401 });
  const { items, txn } = await req.json().catch(() => ({}));
  const list = Array.isArray(items) ? items.filter((x: unknown) => typeof x === "string" && /^(book|module|doc):[\w-]+:(debutant|intermediaire|avance):(fr|en)$/.test(x)) : [];
  if (!list.length || !txn) return NextResponse.json({ error: "Liste d'articles et numéro de transaction requis." }, { status: 400 });
  const code = issueItemToken(list, String(txn));
  if (!code) return NextResponse.json({ error: "ACCESS_TOKEN_SECRET non configuré." }, { status: 503 });
  return NextResponse.json({ code, items: list });
}
