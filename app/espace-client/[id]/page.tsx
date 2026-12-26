import Link from "next/link";
import { notFound } from "next/navigation";
import { currentAccess, tierName } from "../../../lib/access";
import { libraryItems } from "../../../lib/library";
export const dynamic = "force-dynamic";
export default function Reader({ params }: { params: { id: string } }) {
  const item = libraryItems.find((i) => i.id === params.id);
  if (!item) notFound();
  const access = currentAccess();
  if (!access || access.tier < item.minTier) return (
    <main><section className="pageHero"><label>CONTENU RÉSERVÉ</label>
      <h1>🔒 {item.title}</h1>
      <p>{item.description}</p>
      <p>Ce document est réservé aux abonnés {tierName(item.minTier)} et plus.</p>
      <div className="heroCtas"><Link className="btn" href="/#offres">Choisir une formule</Link>
      <Link className="btn ghostLight" href="/espace-client">J&apos;ai déjà un code d&apos;accès</Link></div>
    </section></main>
  );
  return (
    <main>
      <section className="pageHero"><label>{item.category.toUpperCase()} · {item.level.toUpperCase()}</label>
        <h1>{item.icon} {item.title}</h1><p>{item.description}</p>
        <div className="heroCtas"><a className="btn" href={`/api/library/download/${item.id}`}>Télécharger le PDF</a>
        <Link className="btn ghostLight" href="/espace-client">← Ma bibliothèque</Link></div>
      </section>
      <section className="section"><div className="lessonBody"><article>
        {item.sections.map((s) => <div key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></div>)}
      </article></div></section>
    </main>
  );
}
