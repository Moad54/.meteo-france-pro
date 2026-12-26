import PdfLibrary from "../../components/PdfLibrary";

export const metadata = { title: "Bibliothèque PDF — Météo France Pro" };

export default function Bibliotheque() {
  return (
    <main>
      <section className="pageHero">
        <label>BIBLIOTHÈQUE PDF</label>
        <h1>Les supports de cours, <em>à télécharger.</em></h1>
        <p>Documents pédagogiques classés par leçon et par niveau, avec aperçu intégré dans le site et téléchargement libre.</p>
      </section>
      <section className="section">
        <PdfLibrary />
      </section>
    </main>
  );
}
