import Link from "next/link";
import { libraryItems, libraryCategories } from "../../lib/library";
import { tierName } from "../../lib/access";
import OwnerAccess from "../../components/OwnerAccess";
import BookLibrary from "../../components/BookLibrary";
import LevelOffers from "../../components/LevelOffers";
import { currentAccess } from "../../lib/access";
export const dynamic = "force-dynamic";
export const metadata = { title: "Bibliothèque des abonnés — Météo France Pro" };
export default function Bibliotheque() {
  const access = currentAccess();
  return (
    <main>
      <section className="pageHero"><label>BIBLIOTHÈQUE DES ABONNÉS</label>
        <h1>Le savoir météo, <em>en accès exclusif.</em></h1>
        <p>Cours PDF du niveau débutant à avancé, analyses ECMWF et GFS, lecture satellite et radar, nuages, pluie, neige et orages, climat de la France et de l’Europe, exercices et quiz corrigés. Réservé aux clients ayant acheté une formule — voici l&apos;aperçu du catalogue.</p>
        <div className="heroCtas"><Link className="btn" href="/#offres">Devenir abonné</Link>
        <Link className="btn ghostLight" href="/espace-client">Espace client</Link></div>
      </section>
      <section className="section">
        <BookLibrary accessTier={access?.tier ?? 0} ownedItems={access?.items ?? []} />
        <div className="lockedGrid" style={{marginTop:40}}><OwnerAccess /></div>
        {libraryCategories.map((cat) => (
          <div key={cat} className="libCategory"><h2>{cat}</h2>
            <div className="pdfGrid">
              {libraryItems.filter((i) => i.category === cat).map((i) => (
                <article key={i.id} className="pdfCard lockedCard">
                  <div className="pdfCover"><span>🔒</span><small>{i.kind.toUpperCase()}</small></div>
                  <div className="pdfBody"><div className="pdfMeta">{i.level} · Formule {tierName(i.minTier)}+</div>
                    <h3>{i.title}</h3><p>{i.description}</p>
                    <details className="contentsBox"><summary>📋 Contenu détaillé — ce que vous allez apprendre</summary>
                    <ol>{i.sections.map((s,ix)=><li key={ix}>{s.heading}</li>)}</ol>
                    <table className="contentsTable"><tbody>
                      <tr><td>Niveau</td><td>{i.level} · Formule {tierName(i.minTier)}+</td></tr>
                      <tr><td>Sections / pages</td><td>{i.sections.length} sections · ≈{2+i.sections.length*2} pages de lecture en ligne</td></tr>
                      <tr><td>Inclus</td><td>Schémas, tableaux colorés, exemples réels France/Europe, exercices</td></tr>
                    </tbody></table></details>
                    <LevelOffers baseId={`doc:${i.id}`} title={i.title} lang="fr" accessTier={access?.tier ?? 0} ownedItems={access?.items ?? []} readBase={`/espace-client/${i.id}`} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
