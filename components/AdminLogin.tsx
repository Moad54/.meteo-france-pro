"use client";
import { useState } from "react";

export default function AdminLogin() {
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("Vérification…");
    const r = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    const d = await r.json().catch(() => ({}));
    if (r.ok) { setMsg("Bienvenue, administrateur."); location.reload(); }
    else setMsg(d.error || "Code administrateur invalide.");
  }
  return (
    <form onSubmit={submit} className="accessForm">
      <label>🔐 Code d&apos;accès administrateur
        <input type="password" value={code} onChange={(e) => setCode(e.target.value)}
          required autoComplete="current-password" placeholder="Code secret administrateur" />
      </label>
      <button className="btn" type="submit">Ouvrir le tableau de bord</button>
      {msg && <p aria-live="polite">{msg}</p>}
    </form>
  );
}
