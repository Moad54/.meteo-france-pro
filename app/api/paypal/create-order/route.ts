import { NextRequest, NextResponse } from "next/server";
import { paypalItems } from "../../../../lib/paypal-catalog";
import { paypalAuth, paypalBase } from "../../../../lib/paypal-server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const itemId = String(body.itemId ?? body.planId ?? "");
    const item = paypalItems[itemId];
    if (!item) return NextResponse.json({ error: "Formule inconnue." }, { status: 400 });
    const token = await paypalAuth();
    const r = await fetch(paypalBase() + "/v2/checkout/orders", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
        "PayPal-Request-Id": crypto.randomUUID(),
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [{
          description: item.kind === "support" ? item.name : "MÉTÉO FRANCE PRO " + item.name,
          custom_id: item.id,
          reference_id: item.id,
          ...(process.env.PAYPAL_MERCHANT_EMAIL
            ? { payee: { email_address: process.env.PAYPAL_MERCHANT_EMAIL } }
            : {}),
          amount: { currency_code: item.currency, value: item.amount },
        }],
      }),
      cache: "no-store",
    });
    const d = await r.json();
    if (!r.ok) return NextResponse.json({ error: d.message || "Erreur PayPal" }, { status: 502 });
    return NextResponse.json({ orderID: d.id });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Erreur serveur" }, { status: 500 });
  }
}
