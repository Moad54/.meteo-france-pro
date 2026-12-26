import Link from "next/link";
import { CartButton } from "./Cart";

export function Logo() {
  return (
    <span className="logoMark" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="38" height="38" role="img" aria-label="Météo France Pro">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0b3d66" />
            <stop offset="1" stopColor="#2ea3d8" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="22" fill="url(#lg)" />
        <circle cx="31" cy="16" r="5" fill="#ffd166" />
        <path d="M13 33a7 7 0 0 1 .6-13.95A9 9 0 0 1 31 17a6.5 6.5 0 0 1 4 16z" fill="#fff" />
        <path d="M18 38l-1.6 3M25 38l-1.6 3M32 38l-1.6 3" stroke="#bfe6f7" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function SiteHeader() {
  return (
    <header className="siteHeader">
      <Link className="brand" href="/">
        <Logo />
        <span>MÉTÉO <b>FRANCE PRO</b><small>Formation en météorologie</small></span>
      </Link>
      <nav className="mainNav" aria-label="Navigation principale">
        <Link href="/formation">Formations</Link>
        <Link href="/bibliotheque">Bibliothèque PDF</Link>
        <Link href="/modules">Modules France &amp; Europe</Link>
        <Link href="/carte">Carte météo</Link>
        <Link href="/abonnement">Abonnements</Link>
        <Link href="/espace-client">Espace client 🔒</Link>
      </nav>
      <CartButton />
      <Link className="navbtn" href="/soutenir">Soutenir ♥</Link>
    </header>
  );
}
