import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "Météo France Pro",
    payments: "paypal-email-link",
    paymentsActive: true,
    accessDelivery: "manual-after-verification",
  });
}
