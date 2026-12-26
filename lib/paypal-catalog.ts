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
  normal: { id: "normal", name: "NORMAL", amount: "5.00", currency: "EUR", kind: "plan", tier: 1 },
  pro: { id: "pro", name: "PRO", amount: "15.00", currency: "EUR", kind: "plan", tier: 2 },
  "pro-max": { id: "pro-max", name: "PRO MAX", amount: "25.00", currency: "EUR", kind: "plan", tier: 3 },
  "support-5-usd": { id: "support-5-usd", name: "Soutien Météo France Pro — 5 USD", amount: "5.00", currency: "USD", kind: "support" },
  "support-15-usd": { id: "support-15-usd", name: "Soutien Météo France Pro — 15 USD", amount: "15.00", currency: "USD", kind: "support" },
  "support-25-eur": { id: "support-25-eur", name: "Soutien Météo France Pro — 25 EUR", amount: "25.00", currency: "EUR", kind: "support" },
};

export const supportOptions = [
  { id: "support-5-usd", label: "5 USD", amount: "5.00", currency: "USD" as const, text: "Un café pour l'équipe ☕" },
  { id: "support-15-usd", label: "15 USD", amount: "15.00", currency: "USD" as const, text: "Aide à financer de nouveaux cours 📚" },
  { id: "support-25-eur", label: "25 EUR", amount: "25.00", currency: "EUR" as const, text: "Soutien majeur à la plateforme 🛰️" },
];

/** Formules d'abonnement affichées (source unique prix + contenu). */
export const subscriptionPlans = [
  { id: "normal", name: "NORMAL", price: "5", desc: "Pour découvrir les bases.", items: ["Fondamentaux de la météorologie", "Température et précipitations", "Nuages et vents", "Vocabulaire météo français", "Quiz de validation"] },
  { id: "pro", name: "PRO", price: "15", desc: "Pour approfondir l'analyse météo.", items: ["Tout NORMAL", "Orages et perturbations", "Dépressions et anticyclones", "Cartes météo et satellites", "Modèles GFS et ECMWF", "Exercices avancés"] },
  { id: "pro-max", name: "PRO MAX", price: "25", desc: "Le parcours avancé complet.", items: ["Tout PRO", "Bibliothèque complète France & Europe + quiz", "Météorologie synoptique", "Phénomènes extrêmes", "Analyse avancée des modèles", "Études de cas pratiques", "Créer un bulletin météo", "Évaluation finale"] },
] as const;
export type SubscriptionPlanId = (typeof subscriptionPlans)[number]["id"];
export const getSubscriptionPlan = (id: string) => subscriptionPlans.find((p) => p.id === id);

/** البريد الرسمي لاستقبال مدفوعات PayPal (بدون أي مفتاح API). */
export const PAYPAL_RECEIVER_EMAIL = "makrounemoad1@gmail.com";

/**
 * رابط دفع PayPal الرسمي (Payments Standard, cmd=_xclick) :
 * يوجّه الزبون إلى PayPal لإرسال المبلغ الدقيق إلى بريد المالك.
 * بدون مفاتيح API لا يمكن التحقق التلقائي من الدفع :
 * الوصول يُمنح يدوياً من المالك بعد التحقق من الاستلام.
 */
export function paypalEmailPaymentUrl(item: PayPalItem, returnUrl?: string): string {
  const params = new URLSearchParams({
    cmd: "_xclick",
    business: PAYPAL_RECEIVER_EMAIL,
    item_name: `Météo France Pro — ${item.name}`,
    item_number: item.id,
    amount: item.amount,
    currency_code: item.currency,
    no_shipping: "1",
    no_note: "0",
  });
  if (returnUrl) params.set("return", returnUrl);
  return `https://www.paypal.com/cgi-bin/webscr?${params.toString()}`;
}
