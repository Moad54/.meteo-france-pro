import Link from "next/link";
import { lessons } from "../../lib/content";

export const metadata = { title: "Formations — Météo France Pro" };

export default function Formation() {
  return (
    <main>
      <section className="pageHero">
        <label>FORMATION EN MÉTÉOROLOGIE</label>
        <h1>Apprendre la météo, <em>étape par étape.</em></h1>
        <p>{lessons.length} leçons structurées, des bases de l'atmosphère aux modèles numériques et à la prévision professionnelle, entièrement en français.</p>
      </section>
      <section className="section">
        <div className="lessonGrid">
          {lessons.map((l) => (
            <article className="lessonCard" key={l.slug}>
              <small>{l.number} <i>{l.level}</i></small>
              <div className="icon" aria-hidden="true">{l.icon}</div>
              <h3>{l.title}</h3>
              <p>{l.summary}</p>
              <div className="lessonFoot">
                <span>⏱ {l.duration}</span>
                <Link href={`/formation/${l.slug}`}>Commencer →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
