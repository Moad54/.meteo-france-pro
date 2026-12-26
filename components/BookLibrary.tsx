"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { bookTopics, bookPages, ui, type Lang } from "../lib/books";
import LevelOffers from "./LevelOffers";

const tierName = (t: number) => (t >= 3 ? "PRO MAX" : t === 2 ? "PRO" : "NORMAL");

export default function BookLibrary({ accessTier = 0, ownedItems = [] }: { accessTier?: number; ownedItems?: string[] }) {
  const [lang, setLang] = useState<Lang>("fr");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const t = ui[lang];

  const categories = useMemo(() => Array.from(new Set(bookTopics.map((b) => b[`category_${lang}`]))), [lang]);
  const levels = useMemo(() => Array.from(new Set(bookTopics.map((b) => b[`level_${lang}`]))), [lang]);
  const books = bookTopics.filter((b) =>
    (category === "all" || b[`category_${lang}`] === category) &&
    (level === "all" || b[`level_${lang}`] === level) &&
    (b[`title_${lang}`] + b[`description_${lang}`] + b[`category_${lang}`]).toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <div className="langToggle" role="group" aria-label="Language / Langue">
        <button type="button" className={lang === "en" ? "active" : ""} onClick={() => { setLang("en"); setCategory("all"); setLevel("all"); }}>🇬🇧 English</button>
        <button type="button" className={lang === "fr" ? "active" : ""} onClick={() => { setLang("fr"); setCategory("all"); setLevel("all"); }}>🇫🇷 Français</button>
      </div>
      <h2 className="libTitle">{t.library}</h2>
      <p className="intro">{t.heroText}</p>
      <div className="pdfTools">
        <input type="search" placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} aria-label={t.search} />
        <div className="chipRow" role="group" aria-label={t.category}>
          <button type="button" className={"chip" + (category === "all" ? " active" : "")} onClick={() => setCategory("all")}>{t.all}</button>
          {categories.map((c) => <button key={c} type="button" className={"chip" + (category === c ? " active" : "")} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
        <div className="chipRow" role="group" aria-label={t.level}>
          <button type="button" className={"chip" + (level === "all" ? " active" : "")} onClick={() => setLevel("all")}>{t.all}</button>
          {levels.map((l) => <button key={l} type="button" className={"chip" + (level === l ? " active" : "")} onClick={() => setLevel(l)}>{l}</button>)}
        </div>
      </div>
      {books.length === 0 ? <div className="emptyState"><p>{t.noResult}</p></div> : (
        <div className="pdfGrid">
          {books.map((b) => {
            const open = accessTier >= b.tier;
            return (
              <article key={b.slug} className={"pdfCard" + (open ? "" : " lockedCard")}>
                <div className="pdfCover bookCover" style={{ background: `linear-gradient(150deg,hsl(${b.hue},72%,20%),hsl(${b.hue},68%,38%) 60%,hsl(${(b.hue + 40) % 360},75%,52%))` }}>
                  <span>{open ? b.icon : "🔒"}</span>
                  <small>{open ? "PDF" : t.locked.toUpperCase()}</small>
                  <em>{b[`title_${lang}`]}</em>
                </div>
                <div className="pdfBody">
                  <div className="pdfMeta">{b[`category_${lang}`]} · {b[`level_${lang}`]} · {tierName(b.tier)}+ · {bookPages(b.slug, lang)} {t.pages}</div>
                  <h3>{b[`title_${lang}`]}</h3>
                  <p>{b[`description_${lang}`]}</p>
                  <details className="contentsBox"><summary>{lang==="fr"?"📋 Contenu détaillé — ce que vous allez apprendre":"📋 Detailed contents — what you will learn"}</summary>
                    <p className="contentsSub">{b[`subtitle_${lang}`]}</p>
                    <ol>{b[`chapters_${lang}`].map((c:string,i:number)=><li key={i} className={i<3?"lvlBeg":i<6?"lvlMid":"lvlAdv"}>{c} <em>({i<3?(lang==="fr"?"Débutant":"Beginner"):i<6?(lang==="fr"?"Intermédiaire":"Intermediate"):(lang==="fr"?"Avancé":"Advanced")})</em></li>)}</ol>
                    <p className="contentsSub"><strong>{lang==="fr"?"Concepts clés : ":"Key concepts: "}</strong>{b[`concepts_${lang}`].join(" · ")}</p>
                    <table className="contentsTable"><tbody>
                      <tr><td>{lang==="fr"?"Niveau du livre":"Book level"}</td><td>{b[`level_${lang}`]}</td></tr>
                      <tr><td>{lang==="fr"?"Pages (lecture en ligne)":"Pages (online reading)"}</td><td>{bookPages(b.slug, lang)} {t.pages} · 8 {lang==="fr"?"chapitres":"chapters"}</td></tr>
                      <tr><td>{lang==="fr"?"Inclus":"Included"}</td><td>{lang==="fr"?"Objectifs, définitions, schémas, tableaux, exemples réels France/Europe, exercices corrigés":"Objectives, definitions, diagrams, tables, real France/Europe examples, exercises with answers"}</td></tr>
                    </tbody></table></details>
                  <div className="pdfMeta">{lang==="fr"?"Achetez le niveau de votre choix, ou débloquez tout avec un abonnement.":"Buy the level you want, or unlock everything with a subscription."}</div>
                  <LevelOffers baseId={`book:${b.slug}`} title={b[`title_${lang}`]} lang={lang} accessTier={accessTier}
                    ownedItems={ownedItems} readBase={`/espace-client/book-${b.slug}?lang=${lang}`} />
                  {open && <div className="pdfActions"><Link className="btn small ghost" href={`/espace-client/book-${b.slug}?lang=${lang}`}>{t.read}</Link></div>}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
