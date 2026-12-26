export type PayPalItem = {
  id: string;
  name: string;
  amount: string; // format PayPal : "5.00"
  currency: "EUR" | "USD";
  kind: "plan" | "support";
  tier?: number; // niveau d'accès bibliothèque (plans uniquement)
};

/** Catalogue unique des montants PayPal (formules existantes + soutien). */
export const paypalItems: Record<string, PayPalItem> = {
  normal: { id: "normal", name: "NORMAL", amount: "19.00", currency: "EUR", kind: "plan", tier: 1 },
  pro: { id: "pro", name: "PRO", amount: "39.00", currency: "EUR", kind: "plan", tier: 2 },
  "pro-max": { id: "pro-max", name: "PRO MAX", amount: "69.00", currency: "EUR", kind: "plan", tier: 3 },
  "support-5-usd": { id: "support-5-usd", name: "Soutien Météo France Pro — 5 USD", amount: "5.00", currency: "USD", kind: "support" },
  "support-15-usd": { id: "support-15-usd", name: "Soutien Météo France Pro — 15 USD", amount: "15.00", currency: "USD", kind: "support" },
  "support-25-eur": { id: "support-25-eur", name: "Soutien Météo France Pro — 25 EUR", amount: "25.00", currency: "EUR", kind: "support" },
};

export const supportOptions = [
  { id: "support-5-usd", label: "5 USD", amount: "5.00", currency: "USD" as const, text: "Un café pour l'équipe ☕" },
  { id: "support-15-usd", label: "15 USD", amount: "15.00", currency: "USD" as const, text: "Aide à financer de nouveaux cours 📚" },
  { id: "support-25-eur", label: "25 EUR", amount: "25.00", currency: "EUR" as const, text: "Soutien majeur à la plateforme 🛰️" },
];
