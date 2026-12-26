import Link from "next/link";
import { subscriptionPlans } from "../../lib/paypal-catalog";

export const metadata = { title: "Abonnements — Météo France Pro" };

export default function Abonnement() {
  return (
    <main>
      <section className="section" style={{ maxWidth: 1100, margin: "35px auto" }}>
        <div className="eyebrow">Nos abonnements</div>
        <h1 style={{ fontSize: 42 }}>Choisissez votre formule</h1>
        <p className="muted">
          Cliquez sur une formule pour passer directement au paiement sécurisé PayPal.
          Après vérification du paiement par le serveur, votre accès à la bibliothèque
          des abonnés est activé immédiatement pour 31 jours.
        </p>
        <div className="plans" style={{ marginTop: 28 }}>
          {subscriptionPlans.map((p) => (
            <article className={"planCard" + (p.id === "pro" ? " featured" : "")} key={p.id}>
              {p.id === "pro" && <b className="badge">LE PLUS CHOISI</b>}
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="price">{p.price} € <small>/ mois</small></div>
              <hr />
              <ul>{p.items.map((x) => <li key={x}>✓ {x}</li>)}</ul>
              <Link
                className="btn planCta"
                href={`/paiement/${p.id}`}
                aria-label={`Choisir la formule ${p.name} à ${p.price} euros et payer avec PayPal`}
              >
                Choisir {p.name} — {p.price} €
              </Link>
              <small className="secure">Paiement sécurisé via PayPal</small>
            </article>
          ))}
        </div>
        <p className="note">
          Tarifs en euros (EUR). Le montant affiché ici est exactement celui transmis
          à PayPal et vérifié côté serveur avant l&apos;activation de l&apos;accès.
          Vous pouvez aussi <Link href="/soutenir">soutenir la plateforme via PayPal</Link>.
        </p>
      </section>
    </main>
  );
}
