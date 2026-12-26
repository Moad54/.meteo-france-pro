import { NextResponse } from "next/server";

export async function GET() {
  const paypalConfigured = Boolean(
    process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET
  );
  return NextResponse.json({
    status: "ok",
    service: "Météo France Pro",
    payments: paypalConfigured ? "configured" : "not-configured",
    paypalEnv: process.env.PAYPAL_ENV === "live" ? "live" : "sandbox",
  });
}
