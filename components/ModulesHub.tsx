"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { Module, QuizQ, Lang } from "../lib/modules";
import LevelOffers from "./LevelOffers";

const tierName = (t: number) => (t >= 3 ? "PRO MAX" : t === 2 ? "PRO" : "NORMAL");
const T = {
  fr: { title: "Modules France & Europe", intro: "Synoptique, phénomènes extrêmes, modèles avancés, études de cas, atelier bulletin, quiz et évaluation finale — exclusivement la météorologie de la France et de l'Europe.", read: "Lire le module", pdf: "Lecture en ligne", unlock: "Débloquer avec", close: "Fermer", quiz: "Quiz interactif", eval: "Évaluation finale", check: "Valider", score: "Score", restart: "Recommencer", bulletin: "Atelier : créer un bulletin", region: "Région", situation: "Situation générale", evolution: "Évolution", temps: "Températures min / max", wind: "Vent et rafales", confidence: "Confiance", generate: "Générer le bulletin", copy: "Copier", copied: "Copié ✓", levels: "Tous niveaux" },
  en: { title: "France & Europe Modules", intro: "Synoptics, extreme phenomena, advanced models, case studies, bulletin workshop, quizzes and final evaluation — exclusively the meteorology of France and Europe.", read: "Read the module", pdf: "Read online", unlock: "Unlock with", close: "Close", quiz: "Interactive quiz", eval: "Final evaluation", check: "Submit", score: "Score", restart: "Restart", bulletin: "Workshop: create a bulletin", region: "Region", situation: "General situation", evolution: "Evolution", temps: "Min / max temperatures", wind: "Wind and gusts", confidence: "Confidence", generate: "Generate bulletin", copy: "Copy", copied: "Copied ✓", levels: "All levels" },
} as const;

function Quiz({ questions, lang, t }: { questions: QuizQ[]; lang: Lang; t: (typeof T)[Lang] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);
  const score = questions.filter((q, i) => answers[i] === q.answer).length;
  return (
    <div>
      {questions.map((q, i) => (
        <fieldset key={i} className="quizQ">
          <legend><strong>{i + 1}. {q[`q_${lang}`]}</strong></legend>
          {q[`choices_${lang}`].map((c, j) => (
            <label key={j} className={"quizChoice" + (done ? (j === q.answer ? " good" : answers[i] === j ? " bad" : "") : "")}>
              <input type="radio" name={`q${i}`} checked={answers[i] === j} disabled={done}
                onChange={() => setAnswers({ ...answers, [i]: j })} /> {c}
            </label>
          ))}
          {done && <p className="quizWhy">{answers[i] === q.answer ? "✅" : "❌"} {q[`why_${lang}`]}</p>}
        </fieldset>
      ))}
      {!done
        ? <button className="btn" type="button" disabled={Object.keys(answers).length < questions.length} onClick={() => setDone(true)}>{t.check}</button>
        : <div className="notice"><strong>{t.score} : {score}/{questions.length}</strong>
            {" — "}{score >= 9 ? "🏆 Excellent" : score >= 7 ? "🎉 " + (lang === "fr" ? "Très bien" : "Very good") : score >= 5 ? (lang === "fr" ? "En progression" : "Progressing") : (lang === "fr" ? "Reprenez les modules" : "Revisit the modules")}
            {" "}<button className="btn small ghost" type="button" onClick={() => { setAnswers({}); setDone(false); }}>{t.restart}</button></div>}
    </div>
  );
}

function BulletinBuilder({ lang, t }: { lang: Lang; t: (typeof T)[Lang] }) {
  const regions = lang === "fr"
    ? ["Bretagne", "Île-de-France", "Hauts-de-France", "Grand Est", "Auvergne-Rhône-Alpes", "Occitanie / Cévennes", "Provence-Alpes-Côte d'Azur", "Nouvelle-Aquitaine", "Alpes", "Pyrénées"]
    : ["Brittany", "Île-de-France", "Hauts-de-France", "Grand Est", "Auvergne-Rhône-Alpes", "Occitanie / Cévennes", "Provence-Alpes-Côte d'Azur", "Nouvelle-Aquitaine", "Alps", "Pyrenees"];
  const [f, setF] = useState({ region: regions[0], situation: "", evolution: "", temps: "", wind: "", confidence: lang === "fr" ? "élevée" : "high" });
  const [out, setOut] = useState("");
  const [copied, setCopied] = useState(false);
  const gen = () => {
    const date = new Date().toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    setOut(lang === "fr"
      ? `🌦️ BULLETIN MÉTÉO — ${f.region.toUpperCase()}\n${date} · Météo France Pro\n\nSituation générale : ${f.situation || "—"}\nÉvolution : ${f.evolution || "—"}\nTempératures : ${f.temps || "—"}\nVent : ${f.wind || "—"}\nConfiance : ${f.confidence}.`
      : `🌦️ WEATHER BULLETIN — ${f.region.toUpperCase()}\n${date} · Météo France Pro\n\nGeneral situation: ${f.situation || "—"}\nEvolution: ${f.evolution || "—"}\nTemperatures: ${f.temps || "—"}\nWind: ${f.wind || "—"}\nConfidence: ${f.confidence}.`);
    setCopied(false);
  };
  const field = (label: string, key: keyof typeof f, ph: string) => (
    <label>{label}<input value={f[key]} placeholder={ph} onChange={(e) => setF({ ...f, [key]: e.target.value })} /></label>
  );
  return (
    <div className="adminForm" style={{ alignItems: "start" }}>
      <label>{t.region}<select value={f.region} onChange={(e) => setF({ ...f, region: e.target.value })}>{regions.map((r) => <option key={r}>{r}</option>)}</select></label>
      {field(t.situation, "situation", lang === "fr" ? "Dépression sur les îles Britanniques, flux de sud-ouest…" : "Depression over the British Isles, south-westerly flow…")}
      {field(t.evolution, "evolution", lang === "fr" ? "Pluies le matin, éclaircies l'après-midi…" : "Rain in the morning, bright spells later…")}
      {field(t.temps, "temps", "9 °C / 16 °C")}
      {field(t.wind, "wind", lang === "fr" ? "Sud-ouest 40 km/h, rafales 70 sur les caps" : "South-west 40 km/h, gusts 70 on headlands")}
      <label>{t.confidence}<select value={f.confidence} onChange={(e) => setF({ ...f, confidence: e.target.value })}>
        {(lang === "fr" ? ["élevée", "moyenne", "faible"] : ["high", "medium", "low"]).map((c) => <option key={c}>{c}</option>)}
      </select></label>
      <div className="wide" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button className="btn" type="button" onClick={gen}>{t.generate}</button>
        {out && <button className="btn ghost" type="button" onClick={() => { navigator.clipboard?.writeText(out); setCopied(true); }}>{copied ? t.copied : t.copy}</button>}
      </div>
      {out && <pre className="wide bulletinOut">{out}</pre>}
    </div>
  );
}

export default function ModulesHub({ accessTier, ownedItems = [], modules, quiz, evaluation }: {
  accessTier: number; ownedItems?: string[]; modules: Module[]; quiz: QuizQ[]; evaluation: QuizQ[];
}) {
  const [lang, setLang] = useState<Lang>("fr");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [level, setLevel] = useState("all");
  const t = T[lang];
  const levels = useMemo(() => Array.from(new Set(modules.map((m) => m[`level_${lang}`]))), [lang, modules]);
  const shown = modules.filter((m) => level === "all" || m[`level_${lang}`] === level);
  const openModule = modules.find((m) => m.slug === openSlug && accessTier >= m.tier);

  return (
    <div>
      <div className="langToggle" role="group" aria-label="Language / Langue">
        <button type="button" className={lang === "en" ? "active" : ""} onClick={() => { setLang("en"); setLevel("all"); }}>🇬🇧 English</button>
        <button type="button" className={lang === "fr" ? "active" : ""} onClick={() => { setLang("fr"); setLevel("all"); }}>🇫🇷 Français</button>
      </div>
      <h2 className="libTitle">{t.title}</h2>
      <p className="intro">{t.intro}</p>
      <div className="chipRow" role="group" aria-label="Level">
        <button type="button" className={"chip" + (level === "all" ? " active" : "")} onClick={() => setLevel("all")}>{t.levels}</button>
        {levels.map((l) => <button key={l} type="button" className={"chip" + (level === l ? " active" : "")} onClick={() => setLevel(l)}>{l}</button>)}
      </div>
      <div className="pdfGrid" style={{ marginTop: 18 }}>
        {shown.map((m) => {
          const open = accessTier >= m.tier;
          return (
            <article key={m.slug} className={"pdfCard" + (open ? "" : " lockedCard")}>
              <div className="pdfCover"><span>{open ? m.icon : "🔒"}</span><small>{m[`level_${lang}`].toUpperCase()}</small></div>
              <div className="pdfBody">
                <div className="pdfMeta">{m[`level_${lang}`]} · {tierName(m.tier)}+</div>
                <h3>{m[`title_${lang}`]}</h3><p>{m[`desc_${lang}`]}</p>
                <details className="contentsBox"><summary>{lang==="fr"?"📋 Contenu détaillé — ce que vous allez apprendre":"📋 Detailed contents — what you will learn"}</summary>
                  <ol>{m.sections.map((s,i)=><li key={i}>{s[`heading_${lang}`]}</li>)}</ol>
                  <table className="contentsTable"><tbody>
                    <tr><td>{lang==="fr"?"Niveau":"Level"}</td><td>{m[`level_${lang}`]} · {tierName(m.tier)}+</td></tr>
                    <tr><td>{lang==="fr"?"Sections / pages":"Sections / pages"}</td><td>{m.sections.length} sections · ≈{4+m.sections.length*2} {lang==="fr"?"pages de lecture en ligne":"pages of online reading"}</td></tr>
                    <tr><td>{lang==="fr"?"Inclus":"Included"}</td><td>{lang==="fr"?"Schémas, tableaux colorés, exemples réels France/Europe, seuils de vigilance":"Diagrams, coloured tables, real France/Europe examples, warning thresholds"}</td></tr>
                  </tbody></table></details>
                <LevelOffers baseId={`module:${m.slug}`} title={m[`title_${lang}`]} lang={lang} accessTier={accessTier}
                  ownedItems={ownedItems} readBase={`/espace-client/module-${m.slug}?lang=${lang}`} />
                {open && <div className="pdfActions">
                    <button className="btn small" type="button" onClick={() => setOpenSlug(openSlug === m.slug ? null : m.slug)}>{openSlug === m.slug ? t.close : t.read}</button>
                </div>}
              </div>
            </article>
          );
        })}
      </div>

      {openModule && (
        <section className="section" style={{ paddingLeft: 0, paddingRight: 0 }}>
          <h2 className="libTitle">{openModule.icon} {openModule[`title_${lang}`]}</h2>
          <div className="lessonBody"><article>
            {openModule.sections.map((s, i) => <div key={i}><h2>{s[`heading_${lang}`]}</h2><p>{s[`body_${lang}`]}</p></div>)}
          </article></div>
          {openModule.slug === "bulletin" && <><h3>{t.bulletin}</h3><BulletinBuilder lang={lang} t={t} /></>}
          {openModule.slug === "quiz-interactifs" && <><h3>{t.quiz}</h3><Quiz questions={quiz} lang={lang} t={t} /></>}
          {openModule.slug === "evaluation-finale" && <><h3>{t.eval}</h3><Quiz questions={evaluation} lang={lang} t={t} /></>}
        </section>
      )}
    </div>
  );
}
