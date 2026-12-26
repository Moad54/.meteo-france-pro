import Link from "next/link";
import { currentAccess, tierName } from "../../lib/access";
import { libraryItems, libraryCategories } from "../../lib/library";
import AccessRestore from "../../components/AccessRestore";
import OwnerAccess from "../../components/OwnerAccess";
import BookLibrary from "../../components/BookLibrary";
import LevelOffers from "../../components/LevelOffers";
export const metadata = { title: "Espace client — Bibliothèque des abonnés", robots: { index: false } };
export const dynamic = "force-dynamic";
export default function EspaceClient() {
  const access = currentAccess();
  if (!access) return (
    <main>
      <section className="pageHero"><label>ESPACE CLIENT</label>
        <h1>La bibliothèque est <em>réservée aux abonnés.</em></h1>
        <p>Cours PDF, analyses ECMWF/GFS, satellite et radar, climat de la France et de l’Europe, exercices et quiz : un contenu exclusif, accessible après l&apos;achat d&apos;une formule.</p>
      </section>
      <section className="section">
        <div className="lockedGrid">
          <div className="notice">🔒 Vous n&apos;êtes pas connecté comme abonné. Choisissez une formule, payez via PayPal, puis envoyez votre numéro de transaction et le nom de la formule par e-mail : votre code d&apos;accès personnel vous sera envoyé après vérification de la réception du paiement. Si vous avez déjà reçu un code, activez-le ci-dessous.</div>
          <AccessRestore />
          <OwnerAccess />
          <p><Link className="btn" href="/#offres">Voir les formules NORMAL · PRO · PRO MAX</Link></p>
        </div>
      </section>
    </main>
  );
  const unlocked = libraryItems.filter((i) => access.tier >= i.minTier);
  return (
    <main>
      <section className="pageHero"><label>ESPACE CLIENT · {tierName(access.tier)}</label>
        <h1>Bienvenue dans votre <em>bibliothèque.</em></h1>
        <p>{access.tier>0?`Formule ${tierName(access.tier)} active`:"Accès PDF à l'unité actif"} jusqu&apos;au {new Date(access.exp * 1000).toLocaleDateString("fr-FR")}. {unlocked.length} documents débloqués sur {libraryItems.length}.</p>
      </section>
      <section className="section">
        <BookLibrary accessTier={access.tier} ownedItems={access.items ?? []} />
        <div style={{height:56}} />
        {libraryCategories.map((cat) => {
          const items = libraryItems.filter((i) => i.category === cat);
          if (!items.length) return null;
          return (
            <div key={cat} className="libCategory">
              <h2>{cat}</h2>
              <div className="pdfGrid">
                {items.map((i) => {
                  const open = access.tier >= i.minTier;
                  return (
                    <article key={i.id} className={"pdfCard" + (open ? "" : " lockedCard")}>
                      <div className="pdfCover"><span>{open ? i.icon : "🔒"}</span><small>{i.kind.toUpperCase()}</small></div>
                      <div className="pdfBody">
                        <div className="pdfMeta">{i.level} · Formule {tierName(i.minTier)}+</div>
                        <h3>{i.title}</h3><p>{i.description}</p>
                        <details className="contentsBox"><summary>📋 Contenu détaillé — ce que vous allez apprendre</summary>
                    <ol>{i.sections.map((s,ix)=><li key={ix}>{s.heading}</li>)}</ol>
                    <table className="contentsTable"><tbody>
                      <tr><td>Niveau</td><td>{i.level} · Formule {tierName(i.minTier)}+</td></tr>
                      <tr><td>Sections / pages</td><td>{i.sections.length} sections · ≈{2+i.sections.length*2} pages de lecture en ligne</td></tr>
                      <tr><td>Inclus</td><td>Schémas, tableaux colorés, exemples réels France/Europe, exercices</td></tr>
                    </tbody></table></details>
                        <LevelOffers baseId={`doc:${i.id}`} title={i.title} lang="fr" accessTier={access.tier} ownedItems={access.items ?? []} readBase={`/espace-client/${i.id}`} />
                        {open && <div className="pdfActions"><Link className="btn small ghost" href={`/espace-client/${i.id}`}>Lire</Link></div>}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
