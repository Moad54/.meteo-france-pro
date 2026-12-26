import SupportCheckout from "../../components/SupportCheckout";

export const metadata = { title: "Soutenir Météo France Pro" };

export default function Soutenir() {
  return (
    <main>
      <section className="pageHero">
        <label>SOUTENIR MÉTÉO FRANCE PRO</label>
        <h1>La météo s'apprend, <em>la plateforme se soutient.</em></h1>
        <p>Votre soutien finance la création de nouvelles leçons, de supports PDF et d'outils pédagogiques en français. Paiement unique et sécurisé via PayPal, sans engagement.</p>
      </section>
      <section className="section supportSection">
        <SupportCheckout />
        <p className="note">Trois montants au choix : 5 USD, 15 USD ou 25 EUR. Le paiement est créé et vérifié côté serveur via l'API officielle PayPal Checkout.</p>
      </section>
    </main>
  );
}
