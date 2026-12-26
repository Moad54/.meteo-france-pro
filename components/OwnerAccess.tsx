"use client";
import { useState } from "react";
export default function OwnerAccess() {
  const [secret, setSecret] = useState(""); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg("Vérification…");
    const r = await fetch("/api/access/owner", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ secret }) });
    const d = await r.json().catch(() => ({}));
    if (r.ok) { setMsg("Accès propriétaire PRO MAX activé. Bienvenue !"); setTimeout(() => location.href = "/espace-client", 700); }
    else setMsg(d.error || "Secret propriétaire invalide.");
  }
  return (
    <form onSubmit={submit} className="accessForm">
      <label>👑 Propriétaire du site ? Entrez votre secret administrateur pour un accès complet, sans paiement.
        <input type="password" value={secret} onChange={(e) => setSecret(e.target.value)} required autoComplete="current-password" placeholder="Secret administrateur (ADMIN_SECRET)" />
      </label>
      <button className="btn" type="submit">Entrer comme propriétaire</button>
      {msg && <p aria-live="polite">{msg}</p>}
    </form>
  );
}
