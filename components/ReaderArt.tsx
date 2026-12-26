/** Schéma météo coloré (SVG) pour le lecteur en ligne — palette bleu/ciel/orange/rouge. */
export default function ReaderArt({ lang = "fr" }: { lang?: "fr" | "en" }) {
  const t = lang === "en"
    ? { sun: "Sun", cloud: "Cloud", rain: "Rain", low: "Low L", high: "High H", front: "Cold front", temp: "Temperature scale °C" }
    : { sun: "Soleil", cloud: "Nuage", rain: "Pluie", low: "Dépression D", high: "Anticyclone A", front: "Front froid", temp: "Échelle de température °C" };
  return (
    <figure className="readerArt" aria-label={t.temp}>
      <svg viewBox="0 0 720 300" role="img">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7ec8f2" /><stop offset=".65" stopColor="#dff3fd" /><stop offset="1" stopColor="#fff7e8" />
          </linearGradient>
          <linearGradient id="tscale" x1="0" x2="1">
            <stop offset="0" stopColor="#1d4ed8" /><stop offset=".3" stopColor="#38bdf8" /><stop offset=".55" stopColor="#4ade80" />
            <stop offset=".75" stopColor="#facc15" /><stop offset=".9" stopColor="#f97316" /><stop offset="1" stopColor="#dc2626" />
          </linearGradient>
        </defs>
        <rect width="720" height="300" rx="18" fill="url(#sky)" />
        {/* isobares */}
        {[0,1,2,3].map(i=><ellipse key={i} cx="540" cy="120" rx={60+i*34} ry={34+i*20} fill="none" stroke="#2563eb" strokeOpacity={.55-i*.1} strokeWidth="2"/>)}
        <text x="540" y="128" textAnchor="middle" fontSize="30" fontWeight="800" fill="#dc2626">D</text>
        <text x="540" y="152" textAnchor="middle" fontSize="13" fill="#0b3d66">{t.low}</text>
        {[0,1,2].map(i=><ellipse key={'h'+i} cx="120" cy="210" rx={46+i*28} ry={26+i*16} fill="none" stroke="#f97316" strokeOpacity={.6-i*.13} strokeWidth="2"/>)}
        <text x="120" y="218" textAnchor="middle" fontSize="26" fontWeight="800" fill="#2563eb">A</text>
        <text x="120" y="240" textAnchor="middle" fontSize="13" fill="#0b3d66">{t.high}</text>
        {/* soleil */}
        <circle cx="110" cy="72" r="34" fill="#fbbf24" stroke="#f97316" strokeWidth="4"/>
        {[0,45,90,135,180,225,270,315].map(a=><line key={a} x1={110+44*Math.cos(a*Math.PI/180)} y1={72+44*Math.sin(a*Math.PI/180)} x2={110+60*Math.cos(a*Math.PI/180)} y2={72+60*Math.sin(a*Math.PI/180)} stroke="#f97316" strokeWidth="5" strokeLinecap="round"/>)}
        <text x="110" y="30" textAnchor="middle" fontSize="14" fontWeight="700" fill="#92400e">{t.sun}</text>
        {/* nuage + pluie */}
        <g fill="#ffffff" stroke="#93c5fd" strokeWidth="3">
          <ellipse cx="330" cy="96" rx="78" ry="40"/><ellipse cx="285" cy="112" rx="52" ry="30"/><ellipse cx="378" cy="112" rx="56" ry="32"/>
        </g>
        <text x="330" y="102" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0369a1">{t.cloud}</text>
        {[280,315,350,385].map(x=><line key={x} x1={x} y1="150" x2={x-12} y2="190" stroke="#0284c7" strokeWidth="5" strokeLinecap="round"/>)}
        <text x="330" y="216" textAnchor="middle" fontSize="14" fontWeight="700" fill="#075985">{t.rain}</text>
        {/* front froid */}
        <path d="M430 250 L640 250" stroke="#1d4ed8" strokeWidth="4"/>
        {[455,505,555,605].map(x=><path key={x} d={`M${x} 250 l14 -18 l14 18 z`} fill="#1d4ed8"/>)}
        <text x="535" y="278" textAnchor="middle" fontSize="13" fill="#1e3a8a">{t.front}</text>
        {/* échelle température */}
        <rect x="40" y="262" width="300" height="14" rx="7" fill="url(#tscale)"/>
        <text x="40" y="256" fontSize="12" fill="#0b3d66">-10°</text>
        <text x="300" y="256" fontSize="12" fill="#991b1b">+40°</text>
      </svg>
      <figcaption>{t.temp} · {t.low} · {t.high} · {t.front}</figcaption>
    </figure>
  );
}
