import Link from "next/link";
import { notFound } from "next/navigation";
import { lessons, lessonBySlug } from "../../../lib/content";
import { pdfDocuments } from "../../../lib/pdfs";

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const lesson = lessonBySlug(params.slug);
  return { title: lesson ? `${lesson.title} — Météo France Pro` : "Leçon — Météo France Pro" };
}

export default function LessonPage({ params }: { params: { slug: string } }) {
  const lesson = lessonBySlug(params.slug);
  if (!lesson) notFound();
  const idx = lessons.findIndex((l) => l.slug === lesson.slug);
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];
  const docs = pdfDocuments.filter((d) => d.lessonSlug === lesson.slug);

  return (
    <main>
      <section className="pageHero">
        <label>LEÇON {lesson.number} · {lesson.level.toUpperCase()} · ⏱ {lesson.duration}</label>
        <h1><span aria-hidden="true">{lesson.icon}</span> {lesson.title}</h1>
        <p>{lesson.summary}</p>
      </section>
      <section className="section lessonBody">
        <aside className="objectives">
          <h2>Objectifs</h2>
          <ul>{lesson.objectives.map((o) => <li key={o}>✓ {o}</li>)}</ul>
          <h2>À retenir</h2>
          <ul>{lesson.keyPoints.map((k) => <li key={k}>◆ {k}</li>)}</ul>
        </aside>
        <article>
          {lesson.sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </div>
          ))}
          <div className="exercise">
            <h2>✍️ Exercice</h2>
            <p>{lesson.exercise}</p>
          </div>
          {docs.length > 0 && (
            <div className="exercise">
              <h2>📚 Documents PDF de cette leçon</h2>
              <ul>
                {docs.map((d) => (
                  <li key={d.id}><Link href="/bibliotheque">🔒 {d.title} — acheter le PDF</Link> — {d.description}</li>
                ))}
              </ul>
              <p><Link href="/bibliotheque">Voir toute la bibliothèque →</Link></p>
            </div>
          )}
          <nav className="lessonNav" aria-label="Navigation entre leçons">
            {prev ? <Link href={`/formation/${prev.slug}`}>← {prev.title}</Link> : <span />}
            <Link href="/formation">Toutes les leçons</Link>
            {next ? <Link href={`/formation/${next.slug}`}>{next.title} →</Link> : <span />}
          </nav>
        </article>
      </section>
    </main>
  );
}
