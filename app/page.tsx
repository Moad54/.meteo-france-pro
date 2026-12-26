import Link from "next/link";
import PayPalCheckout from "../components/PayPalCheckout";
import { lessons } from "../lib/content";
import { pdfDocuments } from "../lib/pdfs";

const plans = [
  { id: "normal", name: "NORMAL", price: "19", desc: "Pour découvrir les bases.", items: ["Fondamentaux de la météorologie", "Température et précipitations", "Nuages et vents", "Vocabulaire météo français", "Quiz de validation"] },
  { id: "pro", name: "PRO", price: "39", desc: "Pour approfondir l'analyse météo.", items: ["Tout NORMAL", "Orages et perturbations", "Dépressions et anticyclones", "Cartes météo et satellites", "Modèles GFS et ECMWF", "Exercices avancés"] },
  { id: "pro-max", name: "PRO MAX", price: "69", desc: "Le parcours avancé complet.", items: ["Tout PRO","Bibliothèque complète + Maroc + quiz", "Météorologie synoptique", "Phénomènes extrêmes", "Analyse avancée des modèles", "Études de cas pratiques", "Créer un bulletin météo", "Évaluation finale"] },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <label>FORMATION EN MÉTÉOROLOGIE</label>
          <h1>Comprendre le temps.<br /><em>Anticiper l'avenir.</em></h1>
          <p>Apprenez à décrypter l'atmosphère, lire les cartes météorologiques et comprendre les modèles GFS, ECMWF et ICON — entièrement en français.</p>
          <div className="heroCtas">
            <Link className="btn" href="/formation">Découvrir les formations →</Link>
            <Link className="btn ghostLight" href="/bibliotheque">Bibliothèque PDF</Link>
          </div>
          <div className="stats">
            <span><b>{lessons.length}</b> leçons</span>
            <span><b>3</b> niveaux</span>
            <span><b>100%</b> en français</span>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <div>⛈️</div>
          <strong>LABORATOIRE MÉTÉO<br />L'atmosphère en mouvement</strong>
          <small>◉ Analyse synoptique</small>
          <span className="orbit o1">🛰️</span>
          <span className="orbit o2">☁️</span>
          <span className="orbit o3">🌡️</span>
        </div>
      </section>

      <div className="strip">APPRENDRE À SON RYTHME ✳ COURS STRUCTURÉS ⌁ EXERCICES PRATIQUES ◈ PROGRESSION GUIDÉE</div>

      <section className="section" id="cours">
        <label>LE PROGRAMME</label>
        <h2>La météo, étape par étape.</h2>
        <p className="intro">Des bases scientifiques aux analyses avancées, progressez avec un parcours clair et structuré.</p>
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

      <section className="method" id="methode">
        <div className="radar">◉<small>OBSERVER · ANALYSER · PRÉVOIR</small></div>
        <div>
          <label>NOTRE MÉTHODE</label>
          <h2>La science devient<br /><em>accessible.</em></h2>
          <p>Des leçons progressives, des objectifs clairs, des points clés et un exercice par module pour transformer votre curiosité en compétence.</p>
          <p>
            <Link className="btn" href="/carte">Explorer la carte météo →</Link>{" "}
            <Link className="btn ghost" href="/bibliotheque">
              Bibliothèque PDF{pdfDocuments.length ? ` (${pdfDocuments.length})` : ""}
            </Link>
          </p>
        </div>
      </section>

      <section className="section supportTeaser">
        <label>SOUTENIR MÉTÉO FRANCE PRO</label>
        <h2>Un coup de pouce pour la plateforme ?</h2>
        <p className="intro">Soutenez la création de nouvelles leçons et supports PDF avec un paiement unique PayPal de 5 USD, 15 USD ou 25 EUR.</p>
        <Link className="btn" href="/soutenir">Soutenir via PayPal ♥</Link>
      </section>

      <section className="section" id="offres">
        <label>CHOISISSEZ VOTRE PARCOURS</label>
        <h2>Trois niveaux. Une passion.</h2>
        <p className="intro">Sélectionnez la formule adaptée à vos objectifs.</p>
        <div className="plans">
          {plans.map((p) => (
            <article className={p.id === "pro" ? "featured" : ""} key={p.id}>
              {p.id === "pro" && <b className="badge">LE PLUS CHOISI</b>}
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="price">{p.price} € <small>/ mois</small></div>
              <hr />
              <ul>{p.items.map((x) => <li key={x}>✓ {x}</li>)}</ul>
              <PayPalCheckout planId={p.id} planName={p.name} />
              <small className="secure">Paiement sécurisé via PayPal</small>
            </article>
          ))}
        </div>
        <p className="note">Après paiement PayPal vérifié, vous recevez immédiatement votre code d'accès personnel à la bibliothèque des abonnés, valable 31 jours selon la formule choisie.</p>
      </section>
    </main>
  );
}
