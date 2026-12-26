"use client";
import { useState } from "react";
export default function AccessRestore() {
  const [code, setCode] = useState(""); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg("Vérification…");
    const r = await fetch("/api/access/restore", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }) });
    const d = await r.json().catch(() => ({}));
    if (r.ok) { setMsg(`Accès ${d.plan} activé. Bienvenue !`); setTimeout(() => location.reload(), 700); }
    else setMsg(d.error || "Code invalide.");
  }
  return (
    <form onSubmit={submit} className="accessForm">
      <label>Déjà abonné ? Collez votre code d&apos;accès reçu après le paiement.
        <textarea value={code} onChange={(e) => setCode(e.target.value)} rows={3} required placeholder="Votre code d'accès personnel" />
      </label>
      <button className="btn" type="submit">Activer mon accès</button>
      {msg && <p aria-live="polite">{msg}</p>}
    </form>
  );
}
