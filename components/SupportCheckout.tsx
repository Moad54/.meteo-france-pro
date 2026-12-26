"use client";
import { useEffect, useRef, useState } from "react";
import { supportOptions } from "../lib/paypal-catalog";

declare global { interface Window { paypal?: any } }

/**
 * Soutien PayPal : l'utilisateur choisit un montant, puis le SDK PayPal est
 * chargé avec la devise correspondante (USD ou EUR). Aucune donnée fictive :
 * sans NEXT_PUBLIC_PAYPAL_CLIENT_ID, un état explicite est affiché.
 */
export default function SupportCheckout() {
  const [selected, setSelected] = useState(supportOptions[0]);
  const [msg, setMsg] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const cid = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  useEffect(() => {
    if (!cid || !ref.current) return;
    let stop = false;
    // Recharge le SDK si la devise change (le SDK fige la devise au chargement).
    const existing = document.getElementById("paypal-sdk-support") as HTMLScriptElement | null;
    if (existing && existing.dataset.currency !== selected.currency) {
      existing.remove();
      delete window.paypal;
    }
    const render = () => {
      if (stop || !window.paypal || !ref.current) return;
      ref.current.innerHTML = "";
      window.paypal.Buttons({
        style: { layout: "vertical", color: "gold", shape: "rect", label: "paypal" },
        createOrder: async () => {
          const r = await fetch("/api/paypal/create-order", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ itemId: selected.id }),
          });
          const d = await r.json();
          if (!r.ok) throw new Error(d.error || "Erreur PayPal");
          return d.orderID;
        },
        onApprove: async (data: { orderID: string }) => {
          setMsg("Vérification du paiement…");
          const r = await fetch("/api/paypal/capture-order", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderID: data.orderID, itemId: selected.id }),
          });
          const d = await r.json();
          setMsg(r.ok ? `Merci pour votre soutien de ${selected.label} ! Paiement confirmé (${d.captureID}).` : d.error);
        },
        onCancel: () => setMsg("Paiement annulé."),
        onError: () => setMsg("Erreur PayPal. Veuillez réessayer."),
      }).render(ref.current);
    };
    if (window.paypal) render();
    else {
      const s = document.createElement("script");
      s.id = "paypal-sdk-support";
      s.dataset.currency = selected.currency;
      s.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(cid)}&currency=${selected.currency}&intent=capture`;
      s.onload = render;
      s.onerror = () => setMsg("Impossible de charger PayPal. Vérifiez votre connexion.");
      document.body.appendChild(s);
    }
    return () => { stop = true; };
  }, [cid, selected]);

  return (
    <div>
      <div className="supportGrid" role="radiogroup" aria-label="Montant du soutien">
        {supportOptions.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={selected.id === o.id}
            className={"supportCard" + (selected.id === o.id ? " selected" : "")}
            onClick={() => { setSelected(o); setMsg(""); }}>
            <strong>{o.label}</strong>
            <span>{o.text}</span>
          </button>
        ))}
      </div>
      <div className="supportPay">
        {cid ? (
          <>
            <div ref={ref} />
            <small aria-live="polite">{msg || `Paiement sécurisé via PayPal — ${selected.label}, sans engagement.`}</small>
          </>
        ) : (
          <p className="notice">
            Les boutons PayPal s'activeront dès que le compte sera configuré
            (variable <code>NEXT_PUBLIC_PAYPAL_CLIENT_ID</code> côté hébergement).
            Aucun paiement n'est collecté pour le moment.
          </p>
        )}
      </div>
    </div>
  );
}
