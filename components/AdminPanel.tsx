"use client";
import { useEffect, useState } from "react";
import { lessons } from "../lib/content";
import { pdfDocuments } from "../lib/pdfs";

type Draft = { id: string; type: "lecon" | "pdf"; title: string; level: string; detail: string };

const KEY = "mfp-admin-drafts";

/**
 * Administration du contenu.
 * Le projet n'a ni base de données ni authentification : les brouillons sont
 * conservés dans le navigateur (localStorage), exportables en JSON, puis
 * intégrés au code (lib/content.ts / lib/pdfs.ts + public/pdfs/) avant déploiement.
 */
export default function AdminPanel() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [form, setForm] = useState<Draft>({ id: "", type: "pdf", title: "", level: "Débutant", detail: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try { setDrafts(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { setDrafts([]); }
  }, []);

  const save = (next: Draft[]) => { setDrafts(next); localStorage.setItem(KEY, JSON.stringify(next)); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (form.id) {
      save(drafts.map((d) => (d.id === form.id ? form : d)));
      setMsg("Brouillon mis à jour.");
    } else {
      save([...drafts, { ...form, id: crypto.randomUUID() }]);
      setMsg("Brouillon ajouté.");
    }
    setForm({ id: "", type: "pdf", title: "", level: "Débutant", detail: "" });
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(drafts, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "meteo-france-pro-contenu.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importJson = async (file: File) => {
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data)) throw new Error("format");
      save(data);
      setMsg(`${data.length} brouillon(s) importé(s).`);
    } catch { setMsg("Fichier invalide : JSON attendu (tableau de brouillons)."); }
  };

  return (
    <div className="adminWrap">
      <div className="adminStats">
        <div><b>{lessons.length}</b><span>leçons publiées</span></div>
        <div><b>{pdfDocuments.length}</b><span>PDF publiés</span></div>
        <div><b>{drafts.length}</b><span>brouillons locaux</span></div>
      </div>

      <p className="notice">
        <strong>Comment ça marche :</strong> le site est statique (sans base de données ni comptes).
        Préparez ici vos leçons et documents PDF, exportez le JSON, puis intégrez-le au dépôt :
        leçons dans <code>lib/content.ts</code>, PDF dans <code>public/pdfs/</code> + entrée dans
        <code> lib/pdfs.ts</code>. Le redéploiement Vercel publie le contenu. Les brouillons restent
        dans ce navigateur tant qu'ils ne sont pas exportés.
      </p>

      <form className="adminForm" onSubmit={submit}>
        <label>Type
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Draft["type"] })}>
            <option value="pdf">Document PDF</option>
            <option value="lecon">Leçon</option>
          </select>
        </label>
        <label>Titre
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required placeholder="Ex. Les nuages — support de cours" />
        </label>
        <label>Niveau
          <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
            <option>Débutant</option><option>Intermédiaire</option><option>Avancé</option>
          </select>
        </label>
        <label className="wide">Description / contenu
          <textarea rows={4} value={form.detail} onChange={(e) => setForm({ ...form, detail: e.target.value })}
            placeholder="Description du PDF ou plan de la leçon…" />
        </label>
        <button className="btn" type="submit">{form.id ? "Mettre à jour" : "Ajouter le brouillon"}</button>
        {msg && <span aria-live="polite">{msg}</span>}
      </form>

      <div className="adminActions">
        <button type="button" className="btn ghost" onClick={exportJson} disabled={!drafts.length}>Exporter en JSON</button>
        <label className="btn ghost fileBtn">Importer un JSON
          <input type="file" accept="application/json" hidden
            onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} />
        </label>
      </div>

      {drafts.length > 0 && (
        <ul className="draftList">
          {drafts.map((d) => (
            <li key={d.id}>
              <span>{d.type === "pdf" ? "📄" : "🎓"} <b>{d.title}</b> <small>· {d.level}</small></span>
              <span>
                <button type="button" onClick={() => setForm(d)}>Modifier</button>
                <button type="button" onClick={() => save(drafts.filter((x) => x.id !== d.id))}>Supprimer</button>
              </span>
            </li>
          ))}
        </ul>
      )}

      <h3>Contenu publié</h3>
      <ul className="draftList">
        {lessons.map((l) => (
          <li key={l.slug}><span>🎓 <b>{l.title}</b> <small>· {l.level} · /formation/{l.slug}</small></span></li>
        ))}
        {pdfDocuments.map((d) => (
          <li key={d.id}><span>📄 <b>{d.title}</b> <small>· {d.file}</small></span></li>
        ))}
      </ul>
    </div>
  );
}
