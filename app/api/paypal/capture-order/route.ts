import { NextRequest, NextResponse } from "next/server";
import { paypalItems } from "../../../../lib/paypal-catalog";
import { paypalAuth, paypalBase } from "../../../../lib/paypal-server";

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
    if (
      d.status !== "COMPLETED" ||
      unit?.custom_id !== item.id ||
      capture?.amount?.currency_code !== item.currency ||
      capture?.amount?.value !== item.amount
    )
      return NextResponse.json({ error: "Paiement non vérifié." }, { status: 400 });
    return NextResponse.json({
      status: "COMPLETED",
      captureID: capture.id,
      plan: item.name,
      message: item.kind === "support"
        ? "Merci pour votre soutien !"
        : "Paiement vérifié. L'activation automatique du compte nécessite une base de données.",
    });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Erreur serveur" }, { status: 500 });
  }
}
