"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { pdfDocuments, type PdfDocument } from "../lib/pdfs";
import { lessons } from "../lib/content";

const levels = ["Tous", "Débutant", "Intermédiaire", "Avancé"] as const;

export default function PdfLibrary() {
  const [level, setLevel] = useState<(typeof levels)[number]>("Tous");
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState<PdfDocument | null>(null);

  const docs = useMemo(() => pdfDocuments.filter((d) =>
    (level === "Tous" || d.level === level) &&
    (d.title + d.description).toLowerCase().includes(query.toLowerCase())
  ), [level, query]);

  const lessonTitle = (slug: string) => lessons.find((l) => l.slug === slug)?.title ?? slug;

  return (
    <div>
      <div className="pdfTools">
        <input type="search" placeholder="Rechercher un document…" value={query}
          onChange={(e) => setQuery(e.target.value)} aria-label="Rechercher un document PDF" />
        <div className="chipRow" role="group" aria-label="Filtrer par niveau">
          {levels.map((l) => (
            <button key={l} type="button" className={"chip" + (level === l ? " active" : "")}
              onClick={() => setLevel(l)}>{l}</button>
          ))}
        </div>
      </div>

      {pdfDocuments.length === 0 ? (
        <div className="emptyState">
          <div className="emptyIcon">📚</div>
          <h3>La bibliothèque ouvre bientôt</h3>
          <p>
            Aucun document PDF n'est encore publié. Les supports de cours arriveront ici,
            classés par leçon et par niveau, avec aperçu intégré et téléchargement.
            En attendant, les {lessons.length} leçons de la formation sont déjà disponibles en ligne.
          </p>
          <Link className="btn" href="/formation">Découvrir les leçons →</Link>
        </div>
      ) : docs.length === 0 ? (
        <div className="emptyState"><p>Aucun document ne correspond à votre recherche.</p></div>
      ) : (
        <div className="pdfGrid">
          {docs.map((d) => (
            <article className="pdfCard" key={d.id}>
              <div className="pdfCover" aria-hidden="true">
                <span>{d.coverEmoji ?? "📄"}</span>
                <small>PDF</small>
              </div>
              <div className="pdfBody">
                <small className="pdfMeta">{d.level} · {lessonTitle(d.lessonSlug)}{d.pages ? ` · ${d.pages} pages` : ""}{d.size ? ` · ${d.size}` : ""}</small>
                <h3>{d.title}</h3>
                <p>{d.description}</p>
                <div className="pdfActions">
                  <button type="button" className="btn small" onClick={() => setPreview(d)}>Aperçu</button>
                  <a className="btn small ghost" href={d.file} download>Télécharger</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {preview && (
        <div className="pdfPreview" role="dialog" aria-label={`Aperçu de ${preview.title}`}>
          <div className="pdfPreviewHead">
            <strong>{preview.title}</strong>
            <span>
              <a href={preview.file} download>Télécharger</a>
              <button type="button" onClick={() => setPreview(null)} aria-label="Fermer l'aperçu">✕</button>
            </span>
          </div>
          <iframe src={preview.file} title={preview.title} />
        </div>
      )}
    </div>
  );
}
