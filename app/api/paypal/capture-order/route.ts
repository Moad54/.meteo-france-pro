import { NextRequest, NextResponse } from "next/server";
import { paypalItems } from "../../../../lib/paypal-catalog";
import { paypalAuth, paypalBase } from "../../../../lib/paypal-server";
import { ACCESS_COOKIE, issueAccessToken } from "../../../../lib/access";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const itemId = String(body.itemId ?? body.planId ?? "");
    const orderID = body.orderID;
    const item = paypalItems[itemId];
    if (!item || typeof orderID !== "string" || orderID.length > 100)
      return NextResponse.json({ error: "Commande invalide." }, { status: 400 });
    const token = await paypalAuth();
    const r = await fetch(paypalBase() + "/v2/checkout/orders/" + encodeURIComponent(orderID) + "/capture", {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      cache: "no-store",
    });
    const d = await r.json();
    if (!r.ok) return NextResponse.json({ error: d.message || "Capture impossible" }, { status: 502 });
    const unit = d.purchase_units?.[0];
    const capture = unit?.payments?.captures?.[0];
    const expectedMerchant = (process.env.PAYPAL_MERCHANT_EMAIL || "").trim().toLowerCase();
    const payeeEmail = String(unit?.payee?.email_address || "").toLowerCase();
    if (
      d.status !== "COMPLETED" ||
      capture?.status !== "COMPLETED" ||
      unit?.custom_id !== item.id ||
      capture?.amount?.currency_code !== item.currency ||
      capture?.amount?.value !== item.amount ||
      (expectedMerchant && payeeEmail && payeeEmail !== expectedMerchant)
    )
      return NextResponse.json({ error: "Paiement non vérifié." }, { status: 400 });
    // Paiement vérifié : émission du jeton d'accès bibliothèque (plans uniquement).
    const accessCode = item.kind === "plan" && item.tier ? issueAccessToken(item.id, item.tier, capture.id) : null;
    const res = NextResponse.json({
      status: "COMPLETED",
      captureID: capture.id,
      plan: item.name,
      accessCode,
      message: item.kind === "support"
        ? "Merci pour votre soutien !"
        : accessCode
          ? "Paiement vérifié : votre accès à la bibliothèque est actif. Conservez votre code d'accès personnel."
          : "Paiement vérifié, mais l'accès automatique n'est pas encore configuré (ACCESS_TOKEN_SECRET manquant côté serveur). Contactez-nous avec votre numéro de capture.",
    });
    if (accessCode) res.cookies.set(ACCESS_COOKIE, accessCode, {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 31 * 86400,
    });
    return res;
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Erreur serveur" }, { status: 500 });
  }
}
