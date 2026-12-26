"use client";
import { useState } from "react";
export default function LibraryAdmin() {
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg("Validation…");
    const fd = new FormData(e.currentTarget);
    const secret = String(fd.get("secret") || ""); fd.delete("secret");
    const r = await fetch("/api/admin/library-upload", { method: "POST", headers: { "x-admin-secret": secret }, body: fd });
    const d = await r.json().catch(() => ({}));
    setMsg(r.ok ? `PDF valide (${d.validated.name}). Publication : ${d.publish.join(" ")} Entrée catalogue : ${JSON.stringify(d.catalogEntry)}` : (d.error || "Erreur."));
  }
  return (
    <form onSubmit={submit} className="accessForm">
      <h2>📚 Bibliothèque payante — ajouter un PDF</h2>
      <label>Secret administrateur (ADMIN_SECRET)<input name="secret" type="password" required /></label>
      <label>Titre du document<input name="title" required /></label>
      <label>Formule minimale
        <select name="minTier"><option value="1">NORMAL</option><option value="2">PRO</option><option value="3">PRO MAX</option></select>
      </label>
      <label>Fichier PDF<input name="file" type="file" accept="application/pdf" required /></label>
      <button className="btn" type="submit">Valider le PDF</button>
      {msg && <p aria-live="polite">{msg}</p>}
      <small>Sans base de données ni stockage objet, la publication définitive passe par le dépôt : fichier dans content-protected/ + entrée dans lib/library.ts, puis redéploiement. Le contenu n&apos;est jamais exposé publiquement.</small>
    </form>
  );
}
