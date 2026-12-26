"use client";
import { useState } from "react";
import { supportOptions, paypalItems, paypalEmailPaymentUrl, PAYPAL_RECEIVER_EMAIL } from "../lib/paypal-catalog";

/**
 * Soutien PayPal par lien de paiement officiel (cmd=_xclick) vers
 * l'adresse e-mail du propriétaire. Aucune clé API requise.
 */
export default function SupportCheckout() {
  const [selected, setSelected] = useState(supportOptions[0]);
  const payUrl = paypalEmailPaymentUrl(
    paypalItems[selected.id],
    "https://meteo-france-pro.vercel.app/soutenir?retour=1"
  );

  return (
    <div>
      <div className="supportGrid" role="radiogroup" aria-label="Montant du soutien">
        {supportOptions.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={selected.id === o.id}
            className={"supportCard" + (selected.id === o.id ? " selected" : "")}
            onClick={() => setSelected(o)}>
            <strong>{o.label}</strong>
            <span>{o.text}</span>
          </button>
        ))}
      </div>
      <div className="supportPay">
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
          Soutenir avec PayPal — {selected.label}
        </a>
        <small>
          Paiement envoyé à {PAYPAL_RECEIVER_EMAIL} sur le site officiel de
          PayPal, sans engagement. Merci pour votre soutien !
        </small>
      </div>
    </div>
  );
}
