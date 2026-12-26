import Link from "next/link";
import { notFound } from "next/navigation";
import { currentAccess, tierName, hasItem } from "../../../lib/access";
import { shopLevels, levelByKey } from "../../../lib/shop";
import { libraryItems } from "../../../lib/library";
import { modules } from "../../../lib/modules";
import type { Lang } from "../../../lib/books";
import { bookBySlug } from "../../../lib/books-server";
import ReaderArt from "../../../components/ReaderArt";
// @ts-ignore - assemblage JS partagé
import { buildBook } from "../../../lib/bookcontent.js";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };

function Locked({ title, desc, lang }: { title: string; desc: string; lang: Lang }) {
  return (
    <main><section className="pageHero"><label>{lang === "en" ? "SUBSCRIBERS ONLY" : "CONTENU RÉSERVÉ"}</label>
      <h1>🔒 {title}</h1><p>{desc}</p>
      <div className="heroCtas"><Link className="btn" href="/bibliotheque">{lang === "en" ? "🛒 Buy online reading" : "🛒 Acheter la lecture en ligne"}</Link>
      <Link className="btn ghostLight" href="/#offres">{lang === "en" ? "Choose a plan" : "Choisir une formule"}</Link>
      <Link className="btn ghostLight" href="/espace-client">{lang === "en" ? "I already have an access code" : "J'ai déjà un code d'accès"}</Link></div>
    </section></main>
  );
}

function Shell({ kicker, title, desc, lang, levelLabel, children }: any) {
  return (
    <main>
      <section className="pageHero readerHero"><label>{kicker}</label>
        <h1>{title}</h1><p>{desc}</p>
        <div className="heroCtas">
          <span className="readerBadge">📖 {lang === "en" ? "Online reading only" : "Lecture en ligne uniquement"} · {levelLabel}</span>
          <Link className="btn ghostLight" href="/espace-client">← {lang === "en" ? "My library" : "Ma bibliothèque"}</Link>
        </div>
      </section>
      <section className="section readerBody"><ReaderArt lang={lang} />{children}</section>
    </main>
  );
}

const paras = (txt: string) => txt.split("\n\n").map((p, i) => <p key={i}>{p}</p>);

export default function Reader({ params, searchParams }: { params: { id: string }; searchParams: { lang?: string; level?: string } }) {
  const access = currentAccess();
  const lang: Lang = searchParams.lang === "en" ? "en" : "fr";
  const want = levelByKey(searchParams.level);

  if (params.id.startsWith("book-")) {
    const topic = bookBySlug(params.id.slice(5));
    if (!topic) notFound();
    const owned = access ? shopLevels.filter((l) => access.tier >= l.tier || hasItem(access, `book:${topic.slug}:${l.key}:${lang}`)) : [];
    if (!access || owned.length === 0) return <Locked title={topic[`title_${lang}`]} desc={topic[`description_${lang}`]} lang={lang} />;
    const lvl = owned.find((l) => l.key === want.key) ?? owned[owned.length - 1];
    const book = buildBook(topic, lang, lvl.key);
    const L = book.L;
    return (
      <Shell kicker={`${topic[`category_${lang}`].toUpperCase()} · ${topic[`level_${lang}`].toUpperCase()}`}
        title={`${topic.icon} ${book.title}`} desc={book.description} lang={lang}
        levelLabel={lang === "en" ? lvl.label_en : lvl.label_fr}>
        <div className="levelSwitch">{owned.map((l) => (
          <Link key={l.key} className={"chip" + (l.key === lvl.key ? " active" : "")}
            href={`/espace-client/book-${topic.slug}?lang=${lang}&level=${l.key}`}>{lang === "en" ? l.label_en : l.label_fr}</Link>))}
          <Link className="chip" href={`/espace-client/book-${topic.slug}?lang=${lang === "en" ? "fr" : "en"}&level=${lvl.key}`}>{lang === "en" ? "🇫🇷 Français" : "🇬🇧 English"}</Link>
        </div>
        <nav className="tocBox"><h2>{lang === "en" ? "Contents" : "Sommaire"}</h2>
          <ol>{book.chapters.map((c: any, i: number) => <li key={i}>{c.title}</li>)}</ol></nav>
        <article className="chapterCard introCard"><h2>{L.intro}</h2>{paras(book.intro)}</article>
        {book.chapters.map((ch: any, i: number) => (
          <article key={i} className={`chapterCard hue${i % 4}`}>
            <h2><span className="chapNum">{i + 1}</span> {L.chapter} {i + 1} — {ch.title}</h2>
            <div className="objectives"><strong>🎯 {L.objectives}</strong>
              <ul>{ch.objectives.map((o: string, j: number) => <li key={j}>{o}</li>)}</ul></div>
            {paras(ch.body)}
            <table className="contentsTable"><tbody>
              <tr><td>{L.keypoints}</td><td>{ch.keypoints.join(" · ")}</td></tr>
            </tbody></table>
            <div className="summaryBox"><h3>✅ {L.summary}</h3><p>{ch.summary}</p></div>
          </article>
        ))}
        <article className="chapterCard hue2"><h2>📝 {L.quiz}</h2>
          {book.quiz.map((q: any, i: number) => (
            <div key={i} className="quizItem"><p><strong>{i + 1}. {q[`q_${lang}`]}</strong></p><p className="answer">{L.answer} : {q[`a_${lang}`]}</p></div>))}
        </article>
        <article className="chapterCard hue3"><h2>📚 {L.refs}</h2>
          {book.refs.map((r: string, i: number) => <p key={i}>[{i + 1}] {r}</p>)}</article>
      </Shell>
    );
  }

  if (params.id.startsWith("module-")) {
    const mod = modules.find((m) => m.slug === params.id.slice(7));
    if (!mod) notFound();
    const owned = access ? shopLevels.filter((l) => access.tier >= l.tier || hasItem(access, `module:${mod.slug}:${l.key}:${lang}`)) : [];
    if (!access || owned.length === 0) return <Locked title={mod[`title_${lang}`]} desc={mod[`desc_${lang}`]} lang={lang} />;
    const lvl = owned.find((l) => l.key === want.key) ?? owned[owned.length - 1];
    const secs = lvl.key === "debutant" ? mod.sections.slice(0, 1) : mod.sections;
    return (
      <Shell kicker={`${mod[`level_${lang}`].toUpperCase()} · FRANCE & EUROPE`}
        title={`${mod.icon} ${mod[`title_${lang}`]}`} desc={mod[`desc_${lang}`]} lang={lang}
        levelLabel={lang === "en" ? lvl.label_en : lvl.label_fr}>
        <div className="levelSwitch">{owned.map((l) => (
          <Link key={l.key} className={"chip" + (l.key === lvl.key ? " active" : "")}
            href={`/espace-client/module-${mod.slug}?lang=${lang}&level=${l.key}`}>{lang === "en" ? l.label_en : l.label_fr}</Link>))}
          <Link className="chip" href={`/espace-client/module-${mod.slug}?lang=${lang === "en" ? "fr" : "en"}&level=${lvl.key}`}>{lang === "en" ? "🇫🇷 Français" : "🇬🇧 English"}</Link>
        </div>
        <nav className="tocBox"><h2>{lang === "en" ? "Contents" : "Sommaire"}</h2>
          <ol>{secs.map((s, i) => <li key={i}>{s[`heading_${lang}`]}</li>)}</ol></nav>
        {secs.map((s, i) => (
          <article key={i} className={`chapterCard hue${i % 4}`}>
            <h2><span className="chapNum">{i + 1}</span> {s[`heading_${lang}`]}</h2>{paras(s[`body_${lang}`])}
          </article>))}
        {lvl.key === "avance" && (
          <article className="chapterCard hue1"><h2>🎓 {lang === "en" ? "Advanced analysis, thresholds and case work" : "Analyse avancée, seuils et étude de cas"}</h2>
            <table className="contentsTable"><tbody>
              <tr><td>{lang === "en" ? "Method" : "Méthode"}</td><td>{lang === "en" ? "Synoptic regime → mesoscale ingredients → satellite/radar cross-check → risk communication with confidence." : "Régime synoptique → ingrédients de méso-échelle → recoupement satellite/radar → communication du risque avec confiance."}</td></tr>
              <tr><td>{lang === "en" ? "Uncertainty" : "Incertitude"}</td><td>{lang === "en" ? "Quantify with EPS/GEFS ensembles; compare ECMWF/GFS/ICON run-to-run consistency." : "Quantifiez avec les ensembles EPS/GEFS ; comparez la cohérence ECMWF/GFS/ICON d'un run à l'autre."}</td></tr>
              <tr><td>{lang === "en" ? "Thresholds" : "Seuils"}</td><td>{lang === "en" ? "State warning thresholds explicitly and defend a scenario with alternatives." : "Énoncez explicitement les seuils de vigilance et défendez un scénario avec ses alternatives."}</td></tr>
            </tbody></table></article>)}
      </Shell>
    );
  }

  const item = libraryItems.find((i) => i.id === params.id);
  if (!item) notFound();
  const owned = access ? shopLevels.filter((l) => access.tier >= l.tier || hasItem(access, `doc:${item.id}:${l.key}:fr`)) : [];
  if (!access || owned.length === 0) return <Locked title={item.title} desc={item.description} lang="fr" />;
  const lvl = owned.find((l) => l.key === want.key) ?? owned[owned.length - 1];
  const secs = lvl.key === "debutant" ? item.sections.slice(0, 1) : item.sections;
  return (
    <Shell kicker={`${item.category.toUpperCase()} · ${item.level.toUpperCase()}`}
      title={`${item.icon} ${item.title}`} desc={item.description} lang="fr" levelLabel={lvl.label_fr}>
      <div className="levelSwitch">{owned.map((l) => (
        <Link key={l.key} className={"chip" + (l.key === lvl.key ? " active" : "")}
          href={`/espace-client/${item.id}?level=${l.key}`}>{l.label_fr}</Link>))}</div>
      <nav className="tocBox"><h2>Sommaire</h2><ol>{secs.map((s, i) => <li key={i}>{s.heading}</li>)}</ol></nav>
      {secs.map((s, i) => (
        <article key={i} className={`chapterCard hue${i % 4}`}>
          <h2><span className="chapNum">{i + 1}</span> {s.heading}</h2>{paras(s.body)}
        </article>))}
      {lvl.key === "avance" && (
        <article className="chapterCard hue1"><h2>🎓 Analyse avancée et étude de cas</h2>
          <p>Appliquez ce document à une situation réelle France/Europe : comparez ECMWF, GFS et ICON, quantifiez l&apos;incertitude avec les ensembles, énoncez les seuils de vigilance et justifiez votre scénario de prévision avec ses alternatives.</p>
          <table className="contentsTable"><tbody>
            <tr><td>Seuils repères</td><td>Vent orange dès 100 km/h en rafales dans les terres · pluie-inondation orange vers 80–100 mm/24 h · canicule selon seuils départementaux</td></tr>
          </tbody></table></article>)}
    </Shell>
  );
}
