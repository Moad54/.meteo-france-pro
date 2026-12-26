import Link from "next/link";
import { notFound } from "next/navigation";
import PayPalCheckout from "../../../components/PayPalCheckout";
import { getSubscriptionPlan, paypalItems } from "../../../lib/paypal-catalog";

export const dynamic = "force-dynamic";

export function generateMetadata({ params }: { params: { plan: string } }) {
  const plan = getSubscriptionPlan(params.plan);
  return { title: plan ? `Paiement ${plan.name} — Météo France Pro` : "Paiement — Météo France Pro" };
}

export default function Paiement({ params }: { params: { plan: string } }) {
  const plan = getSubscriptionPlan(params.plan);
  if (!plan) notFound();
  const item = paypalItems[plan.id];
  const configured = Boolean(
    process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID &&
    process.env.PAYPAL_CLIENT_ID &&
    process.env.PAYPAL_CLIENT_SECRET
  );

  return (
    <main>
      <section className="section" style={{ maxWidth: 760, margin: "35px auto" }}>
        <div className="eyebrow">Paiement sécurisé PayPal</div>
        <h1 style={{ fontSize: 42 }}>Formule {plan.name}</h1>
        <p className="muted">{plan.desc}</p>

        <article className={"planCard" + (plan.id === "pro" ? " featured" : "")} style={{ marginTop: 24 }}>
          <h3>{plan.name}</h3>
          <div className="price">{plan.price} € <small>/ mois</small></div>
          <hr />
          <ul>{plan.items.map((x) => <li key={x}>✓ {x}</li>)}</ul>
          <p className="muted">
            Montant PayPal : <strong>{item.amount.replace(".", ",")} EUR</strong>.
            L&apos;accès à la bibliothèque n&apos;est activé qu&apos;après capture et
            vérification du paiement par notre serveur (montant, devise et formule).
          </p>
          {configured ? (
            <PayPalCheckout planId={plan.id} planName={plan.name} amountLabel={`${plan.price} €`} />
          ) : (
            <div className="notice" role="status">
              ⏳ Le paiement PayPal est en cours d&apos;activation sur ce site.
              Aucun paiement n&apos;est collecté pour le moment et aucun accès payant
              n&apos;est accordé sans paiement vérifié. Revenez très bientôt pour
              finaliser la formule {plan.name} à {plan.price} €.
            </div>
          )}
          <small className="secure">Paiement officiel PayPal Checkout — vos données bancaires ne transitent pas par ce site.</small>
        </article>

        <p style={{ marginTop: 22 }}>
          <Link className="btn ghost" href="/abonnement">← Changer de formule</Link>
        </p>
      </section>
    </main>
  );
}
