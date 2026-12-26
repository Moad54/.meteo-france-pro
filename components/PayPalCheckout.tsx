"use client";
import { useEffect, useRef, useState } from "react";

declare global { interface Window { paypal?: any } }

/**
 * PayPal Checkout officiel (SDK + création/capture côté serveur).
 * Le montant vient du catalogue serveur (lib/paypal-catalog.ts) : le client
 * n'envoie que l'identifiant de la formule, jamais un montant.
 * L'accès payant n'est accordé qu'après capture vérifiée par le serveur.
 */
export default function PayPalCheckout({
  planId,
  planName,
  amountLabel,
}: {
  planId: string;
  planName: string;
  amountLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [msg, setMsg] = useState(
    `Paiement sécurisé via PayPal${amountLabel ? ` — ${amountLabel}` : ""}`
  );
  const [code, setCode] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const cid = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
    if (!cid) {
      setMsg("Le paiement PayPal est en cours d'activation. Aucun paiement n'est collecté pour le moment.");
      return;
    }
    let stop = false;
    const render = () => {
      if (stop || !window.paypal || !ref.current) return;
      ref.current.innerHTML = "";
      window.paypal
        .Buttons({
          style: { layout: "vertical", color: "gold", shape: "rect", label: "paypal" },
          createOrder: async () => {
            const r = await fetch("/api/paypal/create-order", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ planId }),
            });
            const d = await r.json().catch(() => ({}));
            if (!r.ok || !d.orderID) throw new Error(d.error || "Création de commande PayPal impossible.");
            return d.orderID;
          },
          onApprove: async (data: { orderID: string }) => {
            setMsg("Paiement approuvé — vérification par le serveur…");
            try {
              const r = await fetch("/api/paypal/capture-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderID: data.orderID, planId }),
              });
              const d = await r.json().catch(() => ({}));
              if (r.ok && d.status === "COMPLETED") {
                setConfirmed(true);
                if (d.accessCode) setCode(d.accessCode);
                setMsg(
                  `✅ Paiement confirmé — formule ${planName}${amountLabel ? ` (${amountLabel})` : ""}. ` +
                  `Référence PayPal : ${d.captureID}. ${d.message || ""}`
                );
              } else {
                setMsg(d.error || "Paiement non vérifié : aucun accès n'a été accordé.");
              }
            } catch {
              setMsg("Vérification impossible pour le moment : aucun accès n'a été accordé. Réessayez ou contactez-nous avec votre référence PayPal.");
            }
          },
          onCancel: () => setMsg("Paiement annulé. Aucun montant n'a été débité."),
          onError: () => setMsg("Erreur PayPal. Veuillez réessayer."),
        })
        .render(ref.current)
        .catch(() => setMsg("Impossible d'afficher le bouton PayPal. Vérifiez votre connexion."));
    };
    // SDK chargé une seule fois, en EUR (devise des formules).
    const existing = document.getElementById("paypal-sdk") as HTMLScriptElement | null;
    if (window.paypal && existing?.dataset.currency === "EUR") render();
    else if (existing && existing.dataset.currency === "EUR") existing.addEventListener("load", render, { once: true });
    else {
      if (existing) { existing.remove(); delete window.paypal; }
      const s = document.createElement("script");
      s.id = "paypal-sdk";
      s.dataset.currency = "EUR";
      s.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(cid)}&currency=EUR&intent=capture`;
      s.onload = render;
      s.onerror = () => setMsg("Impossible de charger PayPal. Vérifiez votre connexion.");
      document.body.appendChild(s);
    }
    return () => { stop = true; };
  }, [planId, planName, amountLabel]);

  return (
    <div className="pay">
      {!confirmed && <div ref={ref} />}
      <small aria-live="polite">{msg}</small>
      {code && (
        <div className="accessCodeBox">
          <b>🔑 Votre code d&apos;accès personnel</b>
          <code>{code}</code>
          <small>Conservez-le précieusement : il active votre bibliothèque sur tous vos appareils via l&apos;espace client.</small>
          <a className="btn small" href="/espace-client">Ouvrir ma bibliothèque</a>
        </div>
      )}
      {confirmed && !code && (
        <p><a className="btn small" href="/espace-client">Ouvrir mon espace client</a></p>
      )}
    </div>
  );
}
