import Link from "next/link";
import { Logo } from "./SiteHeader";

export default function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="footBrand">
        <Logo />
        <div>
          <b>MÉTÉO FRANCE PRO</b>
          <p>Plateforme de formation en météorologie, entièrement en français.</p>
        </div>
      </div>
      <nav aria-label="Pied de page">
        <Link href="/formation">Formations</Link>
        <Link href="/bibliotheque">Bibliothèque PDF</Link>
        <Link href="/carte">Carte météo</Link>
        <Link href="/abonnement">Abonnements</Link>
        <Link href="/soutenir">Soutenir</Link>
        <Link href="/admin">Administration</Link>
      </nav>
      <small>© 2026 Météo France Pro — Comprendre le temps, anticiper l'avenir. Les contenus pédagogiques ne remplacent pas les bulletins et vigilances officiels.</small>
    </footer>
  );
}
