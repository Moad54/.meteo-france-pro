import Link from "next/link";
import { notFound } from "next/navigation";
import { currentAccess, tierName, hasItem } from "../../../lib/access";
import { shopLevels } from "../../../lib/shop";
import { libraryItems } from "../../../lib/library";
import type { Lang } from "../../../lib/books";
import { bookBySlug } from "../../../lib/books-server";
// @ts-ignore - assemblage JS partagé avec le générateur PDF
import { buildBook } from "../../../lib/bookcontent.js";

export const dynamic = "force-dynamic";

export default function Reader({ params, searchParams }: { params: { id: string }; searchParams: { lang?: string } }) {
  const access = currentAccess();
  if (params.id.startsWith("book-")) {
    const topic = bookBySlug(params.id.slice(5));
    if (!topic) notFound();
    const lang: Lang = searchParams.lang === "en" ? "en" : "fr";
    const ownedBookLevels = access ? shopLevels.filter((l) => access.tier >= l.tier || hasItem(access, `book:${topic.slug}:${l.key}:${lang}`)) : [];
    if (!access || ownedBookLevels.length === 0) return (
      <main><section className="pageHero"><label>{lang === "en" ? "SUBSCRIBERS ONLY" : "CONTENU RÉSERVÉ"}</label>
        <h1>🔒 {topic[`title_${lang}`]}</h1>
        <p>{topic[`description_${lang}`]}</p>
        <div className="heroCtas"><Link className="btn" href="/bibliotheque">{lang === "en" ? "🛒 Buy this PDF" : "🛒 Acheter ce PDF"}</Link><Link className="btn ghostLight" href="/#offres">{lang === "en" ? "Choose a plan" : "Choisir une formule"}</Link>
        <Link className="btn ghostLight" href="/espace-client">{lang === "en" ? "I already have an access code" : "J'ai déjà un code d'accès"}</Link></div>
      </section></main>
    );
    const book = buildBook(topic, lang);
    const L = book.L;
    return (
      <main>
        <section className="pageHero"><label>{topic[`category_${lang}`].toUpperCase()} · {topic[`level_${lang}`].toUpperCase()}</label>
          <h1>{topic.icon} {book.title}</h1><p>{book.description}</p>
          <div className="heroCtas">
            {ownedBookLevels.map((l) => <a key={l.key} className="btn" href={`/api/library/download/book-${topic.slug}?lang=${lang}&level=${l.key}`}>{lang === "en" ? "Download" : "Télécharger"} · {lang === "en" ? l.label_en : l.label_fr}</a>)}
            <Link className="btn ghostLight" href={`/espace-client/book-${topic.slug}?lang=${lang === "en" ? "fr" : "en"}`}>{lang === "en" ? "🇫🇷 Français" : "🇬🇧 English"}</Link>
            <Link className="btn ghostLight" href="/espace-client">← {lang === "en" ? "My library" : "Ma bibliothèque"}</Link>
          </div>
        </section>
        <section className="section"><div className="lessonBody"><article>
          <h2>{L.intro}</h2>
          {book.intro.split("\n\n").map((p: string, i: number) => <p key={i}>{p}</p>)}
          {book.chapters.map((ch: any, i: number) => (
            <div key={i}>
              <h2>{L.chapter} {i + 1} — {ch.title}</h2>
              {ch.body.split("\n\n").map((p: string, j: number) => <p key={j}>{p}</p>)}
              <div className="exercise"><h2>{L.summary}</h2><p>{ch.summary}</p></div>
            </div>
          ))}
          <h2>{L.quiz}</h2>
          {book.quiz.map((q: any, i: number) => (
            <div key={i}><p><strong>{i + 1}. {q[`q_${lang}`]}</strong></p><p>{L.answer} : {q[`a_${lang}`]}</p></div>
          ))}
          <h2>{L.refs}</h2>
          {book.refs.map((r: string, i: number) => <p key={i}>[{i + 1}] {r}</p>)}
        </article></div></section>
      </main>
    );
  }
  const item = libraryItems.find((i) => i.id === params.id);
  if (!item) notFound();
  const ownedDocLevels = access ? shopLevels.filter((l) => access.tier >= l.tier || hasItem(access, `doc:${item.id}:${l.key}:fr`)) : [];
  if (!access || ownedDocLevels.length === 0) return (
    <main><section className="pageHero"><label>CONTENU RÉSERVÉ</label>
      <h1>🔒 {item.title}</h1>
      <p>{item.description}</p>
      <p>Ce document est réservé aux abonnés {tierName(item.minTier)} et plus.</p>
      <div className="heroCtas"><Link className="btn" href="/bibliotheque">🛒 Acheter ce PDF</Link><Link className="btn ghostLight" href="/#offres">Choisir une formule</Link>
      <Link className="btn ghostLight" href="/espace-client">J&apos;ai déjà un code d&apos;accès</Link></div>
    </section></main>
  );
  return (
    <main>
      <section className="pageHero"><label>{item.category.toUpperCase()} · {item.level.toUpperCase()}</label>
        <h1>{item.icon} {item.title}</h1><p>{item.description}</p>
        <div className="heroCtas">{ownedDocLevels.map((l) => <a key={l.key} className="btn" href={`/api/library/download/${item.id}?level=${l.key}`}>Télécharger · {l.label_fr}</a>)}
        <Link className="btn ghostLight" href="/espace-client">← Ma bibliothèque</Link></div>
      </section>
      <section className="section"><div className="lessonBody"><article>
        {item.sections.map((s) => <div key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></div>)}
      </article></div></section>
    </main>
  );
}
