import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getSubscriptionPlan,
  paypalItems,
  paypalEmailPaymentUrl,
  PAYPAL_RECEIVER_EMAIL,
} from "../../../lib/paypal-catalog";

export const dynamic = "force-dynamic";

export function generateMetadata({ params }: { params: { plan: string } }) {
  const plan = getSubscriptionPlan(params.plan);
  return { title: plan ? `Paiement ${plan.name} — Météo France Pro` : "Paiement — Météo France Pro" };
}

export default function Paiement({
  params,
  searchParams,
}: {
  params: { plan: string };
  searchParams?: { retour?: string };
}) {
  const plan = getSubscriptionPlan(params.plan);
  if (!plan) notFound();
  const item = paypalItems[plan.id];
  const payUrl = paypalEmailPaymentUrl(
    item,
    `https://meteo-france-pro.vercel.app/paiement/${plan.id}?retour=1`
  );
  const amountLabel = `${item.amount.replace(".", ",")} ${item.currency}`;
  const mailto = `mailto:${PAYPAL_RECEIVER_EMAIL}?subject=${encodeURIComponent(
    `Activation formule ${plan.name} — Météo France Pro`
  )}&body=${encodeURIComponent(
    `Bonjour,\n\nJe viens de payer la formule ${plan.name} (${amountLabel}) via PayPal.\nNuméro de transaction PayPal : \nNom : \n\nMerci de m'envoyer mon code d'accès.\n`
  )}`;

  return (
    <main>
      <section className="section" style={{ maxWidth: 760, margin: "35px auto" }}>
        <div className="eyebrow">Paiement PayPal</div>
        <h1 style={{ fontSize: 42 }}>Formule {plan.name}</h1>
        <p className="muted">{plan.desc}</p>

        {searchParams?.retour ? (
          <div className="notice" role="status" style={{ marginTop: 20 }}>
            Merci ! Si votre paiement PayPal est terminé, envoyez-nous le
            <strong> numéro de transaction PayPal</strong> à{" "}
            <a href={mailto}><strong>{PAYPAL_RECEIVER_EMAIL}</strong></a>{" "}
            pour recevoir votre code d&apos;accès après vérification de la
            réception du paiement. L&apos;accès n&apos;est pas activé
            automatiquement par ce retour sur le site.
          </div>
        ) : null}

        <article className={"planCard" + (plan.id === "pro" ? " featured" : "")} style={{ marginTop: 24 }}>
          <h3>{plan.name}</h3>
          <div className="price">{plan.price} € <small>/ mois</small></div>
          <hr />
          <ul>{plan.items.map((x) => <li key={x}>✓ {x}</li>)}</ul>

          <p className="muted">
            Montant à payer via PayPal : <strong>{amountLabel}</strong>,
            envoyé à <strong>{PAYPAL_RECEIVER_EMAIL}</strong>.
          </p>

          <a
            className="btn"
            href={payUrl}
            style={{
              display: "block",
              textAlign: "center",
              background: "#0070ba",
              color: "#fff",
              fontSize: 16,
              padding: "18px 19px",
            }}
          >
            Payer {amountLabel} avec PayPal
          </a>

          <div className="notice" role="note" style={{ marginTop: 18 }}>
            <strong>Comment activer votre accès :</strong>
            <ol style={{ margin: "8px 0 0", paddingLeft: 20 }}>
              <li>Cliquez sur le bouton PayPal et payez exactement <strong>{amountLabel}</strong>.</li>
              <li>Gardez le <strong>numéro de transaction</strong> affiché par PayPal.</li>
              <li>
                Envoyez ce numéro à{" "}
                <a href={mailto}><strong>{PAYPAL_RECEIVER_EMAIL}</strong></a>{" "}
                en indiquant la formule {plan.name}.
              </li>
              <li>
                Après vérification de la réception du paiement, vous recevrez
                votre code d&apos;accès personnel à activer dans votre espace client.
              </li>
            </ol>
          </div>

          <small className="secure">
            Paiement effectué sur le site officiel de PayPal — vos données
            bancaires ne transitent pas par ce site.
          </small>
        </article>

        <p style={{ marginTop: 22 }}>
          <Link className="btn ghost" href="/abonnement">← Changer de formule</Link>
        </p>
      </section>
    </main>
  );
}
