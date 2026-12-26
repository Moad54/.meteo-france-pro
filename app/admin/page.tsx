import Link from "next/link";
import AdminPanel from "../../components/AdminPanel";
import LibraryAdmin from "../../components/LibraryAdmin";
import IssueAccess from "../../components/IssueAccess";
import AdminLogin from "../../components/AdminLogin";
import AdminLogout from "../../components/AdminLogout";
import BookLibrary from "../../components/BookLibrary";
import { isAdmin } from "../../lib/admin-session";
import { libraryItems, libraryCategories } from "../../lib/library";
import { lessons } from "../../lib/content";
import { bookTopics } from "../../lib/books";

export const metadata = {
  title: "Administration — Météo France Pro",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default function Admin() {
  if (!isAdmin()) {
    return (
      <main>
        <section className="pageHero">
          <label>ADMINISTRATION</label>
          <h1>Espace <em>administrateur.</em></h1>
          <p>Cette page est réservée au propriétaire du site. Entrez votre code d&apos;accès administrateur pour ouvrir le tableau de bord.</p>
        </section>
        <section className="section">
          <div className="lockedGrid">
            <AdminLogin />
          </div>
        </section>
      </main>
    );
  }
  const totalPages = bookTopics.reduce((s, b) => s + b.pages.fr + b.pages.en, 0);
  return (
    <main>
      <section className="pageHero">
        <label>👑 TABLEAU DE BORD ADMINISTRATEUR</label>
        <h1>Tout le contenu, <em>sans paiement.</em></h1>
        <p>Accès complet activé : les {bookTopics.length} livres en français et en anglais, les {libraryItems.length} documents PDF et les {lessons.length} leçons — lecture et téléchargement libres, comme si tout était acheté.</p>
        <div className="heroCtas">
          <Link className="btn" href="/bibliotheque">Bibliothèque</Link>
          <Link className="btn ghostLight" href="/espace-client">Espace client</Link>
          <Link className="btn ghostLight" href="/formation">Formations</Link>
          <AdminLogout />
        </div>
      </section>
      <section className="section">
        <div className="adminStats">
          <div><b>{bookTopics.length * 2}</b><span>PDF livres (FR + EN)</span></div>
          <div><b>{totalPages}</b><span>Pages de livres</span></div>
          <div><b>{libraryItems.length}</b><span>Documents bibliothèque</span></div>
          <div><b>{lessons.length}</b><span>Leçons formation</span></div>
        </div>

        <div style={{ height: 48 }} />
        <BookLibrary accessTier={3} />

        <div style={{ height: 56 }} />
        <h2 className="libTitle">Documents PDF de la bibliothèque</h2>
        {libraryCategories.map((cat) => {
          const items = libraryItems.filter((i) => i.category === cat);
          if (!items.length) return null;
          return (
            <div key={cat} className="libCategory">
              <h2>{cat}</h2>
              <div className="pdfGrid">
                {items.map((i) => (
                  <article key={i.id} className="pdfCard">
                    <div className="pdfCover"><span>{i.icon}</span><small>{i.kind.toUpperCase()}</small></div>
                    <div className="pdfBody">
                      <div className="pdfMeta">{i.level} · Niveau {i.minTier} · Accès admin</div>
                      <h3>{i.title}</h3><p>{i.description}</p>
                      <div className="pdfActions">
                        <Link className="btn small" href={`/espace-client/${i.id}`}>Lire</Link>
                        <a className="btn small ghost" href={`/api/library/download/${i.id}?level=avance`}>Télécharger le PDF</a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}

        <h2 className="libTitle">Leçons de formation</h2>
        <div className="pdfGrid">
          {lessons.map((l) => (
            <article key={l.slug} className="pdfCard">
              <div className="pdfBody">
                <div className="pdfMeta">{l.icon} {l.level} · {l.duration}</div>
                <h3>{l.title}</h3><p>{l.summary}</p>
                <div className="pdfActions">
                  <Link className="btn small" href={`/formation/${l.slug}`}>Ouvrir la leçon</Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div style={{ height: 56 }} />
        <h2 className="libTitle">Gestion du contenu</h2>
        <p className="intro">Préparez les leçons et les documents PDF, exportez-les, puis publiez-les via le dépôt GitHub et le redéploiement Vercel.</p>
        <AdminPanel />
        <IssueAccess />
        <LibraryAdmin />
      </section>
    </main>
  );
}
