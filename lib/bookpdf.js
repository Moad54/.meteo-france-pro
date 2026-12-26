// Générateur PDF des livres (sans dépendance) : couverture, sommaire,
// chapitres, tableaux, diagrammes vectoriels, quiz corrigé, références.
import { buildBook } from "./bookcontent.js";

function esc(s) {
  return String(s).replace(/[^\x20-\x7E\xA0-\xFF]/g, (c) =>
    ({ "—": "-", "–": "-", "’": "'", "‘": "'", "«": '"', "»": '"', "œ": "oe", "Œ": "OE", "…": "...", "°": "°", "₂": "2", "≈": "~", "≥": ">=", "≤": "<=", "×": "x", "→": "->" })[c] || "")
    .replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}
function hsl(h, s, l) {
  s /= 100; l /= 100; const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)].map((v) => v.toFixed(3)).join(" ");
}
function wrap(text, width) {
  const out = [];
  for (const para of String(text).split("\n")) {
    if (!para.trim()) { out.push(""); continue; }
    let line = "";
    for (const w of para.split(/\s+/)) {
      if ((line + " " + w).trim().length > width) { out.push(line.trim()); line = w; }
      else line += " " + w;
    }
    if (line.trim()) out.push(line.trim());
  }
  return out;
}

export function bookPdf(topic, lang, level = "avance") {
  const book = buildBook(topic, lang, level);
  const levelLabel = { debutant: lang==="en"?"Beginner (Normal) edition":"Édition Débutant (Normal)", intermediaire: lang==="en"?"Intermediate edition":"Édition Intermédiaire", avance: lang==="en"?"Advanced edition":"Édition Avancée" }[level] || level;
  const L = book.L;
  const dark = hsl(topic.hue ?? 205, 72, 20), mid = hsl(topic.hue ?? 205, 68, 38), light = hsl(topic.hue ?? 205, 80, 88);
  const pages = []; // array of content-stream strings
  let cur = "", y = 0;
  const W = 595, H = 842, M = 52;
  function newPage() { if (cur) pages.push(cur); cur = ""; y = H - 64; footer(); }
  function footer() {
    cur += `${mid} rg 0 0 ${W} 26 re f\n1 1 1 rg BT /F1 8 Tf ${M} 11 Td (Meteo France Pro - Meteorology Learning Library) Tj ET\n`;
    cur += `BT /F1 8 Tf ${W - M - 60} 11 Td (${esc(book.title.slice(0, 34))}) Tj ET\n0 0 0 rg\n`;
  }
  function text(t, size, gap, opts = {}) {
    const width = opts.width || Math.floor((W - 2 * M) / (size * 0.52));
    for (const line of wrap(t, width)) {
      if (y < 64) newPage();
      if (line) cur += `${opts.color || "0.08 0.16 0.24"} rg BT /${opts.bold ? "F2" : "F1"} ${size} Tf ${opts.x || M} ${y} Td (${esc(line)}) Tj ET\n`;
      y -= gap;
    }
  }
  function rule() { cur += `${mid} rg ${M} ${y + 6} ${W - 2 * M} 1.6 re f\n`; y -= 14; }
  function diagram(kind, caption) {
    if (y < 300) newPage();
    const x0 = M + 30, y0 = y - 190, w = W - 2 * M - 60, h = 170;
    cur += `0.96 0.98 1 rg ${M} ${y0 - 8} ${W - 2 * M} ${h + 26} re f\n`;
    cur += `0.35 0.45 0.55 RG 1 w ${x0} ${y0} m ${x0} ${y0 + h} l ${x0} ${y0} m ${x0 + w} ${y0} l S\n`;
    const curves = kind % 3;
    const cols = [mid, hsl(((topic.hue ?? 205) + 40) % 360, 75, 45), hsl(((topic.hue ?? 205) + 320) % 360, 70, 50)];
    for (let ci = 0; ci <= curves; ci++) {
      cur += `${cols[ci]} RG 2 w `;
      for (let i = 0; i <= 40; i++) {
        const px = x0 + (i / 40) * w;
        const v = kind % 2 === 0
          ? Math.exp(-Math.pow(i / 40 - 0.35 - ci * 0.18, 2) / 0.03)
          : 0.85 - 0.65 * (i / 40) + 0.12 * Math.sin(i / 5 + ci);
        const py = y0 + 8 + Math.max(0.03, Math.min(0.95, v)) * (h - 18);
        cur += `${px.toFixed(1)} ${py.toFixed(1)} ${i === 0 ? "m" : "l"} `;
      }
      cur += "S\n";
    }
    for (let g = 1; g < 5; g++) cur += `0.85 0.9 0.94 RG 0.6 w ${x0} ${y0 + (g * h) / 5} m ${x0 + w} ${y0 + (g * h) / 5} l S\n`;
    y = y0 - 26;
    text(caption, 9.5, 13, { color: "0.3 0.42 0.52" });
    y -= 8;
  }
  function table(rows) {
    for (const [a, b] of rows) {
      const lines = wrap(b, 62);
      const rowH = Math.max(22, lines.length * 12 + 8);
      if (y - rowH < 60) newPage();
      cur += `${light} rg ${M} ${y - rowH + 12} 150 ${rowH} re f\n`;
      cur += `0.8 0.87 0.92 RG 0.7 w ${M} ${y - rowH + 12} ${W - 2 * M} ${rowH} re S\n`;
      const saveY = y;
      text(a, 10, 12, { bold: true, width: 24 });
      y = saveY;
      text(b, 10, 12, { x: M + 160, width: 62 });
      y = saveY - rowH;
    }
    y -= 10;
  }

  // ---- Cover ----
  cur = `${dark} rg 0 0 ${W} ${H} re f\n${mid} rg 0 ${H - 300} ${W} 300 re f\n`;
  cur += `${hsl(topic.hue ?? 205, 85, 65)} rg ${W - 190} ${H - 210} 120 120 re f\n`;
  y = H - 110;
  text("MÉTÉO FRANCE PRO", 15, 22, { bold: true, color: "1 1 1" });
  text("METEOROLOGY LEARNING LIBRARY", 10.5, 40, { color: light });
  text(book.title, 30, 36, { bold: true, color: "1 1 1", width: 30 });
  y -= 8; text(book.subtitle, 14, 20, { color: light, width: 52 });
  y = 330;
  text(book.description, 12, 18, { color: "0.88 0.94 0.98", width: 66 });
  y -= 16;
  text(`${levelLabel} · ${topic[`category_${lang}`]} · ${lang === "en" ? "English edition" : "Édition française"}`, 11.5, 18, { bold: true, color: "1 1 1" });
  text(lang === "en" ? "A complete scientific textbook: theory, observations, diagrams, case studies, exercises with answers."
                     : "Un manuel scientifique complet : théorie, observations, diagrammes, études de cas, exercices corrigés.",
       11, 16, { color: light, width: 66 });
  pages.push(cur); cur = "";

  // ---- TOC ----
  newPage();
  text(lang === "en" ? "Table of contents" : "Sommaire", 22, 30, { bold: true, color: dark });
  rule();
  text(`${L.intro}`, 12.5, 24, { bold: true });
  book.chapters.forEach((ch, i) => text(`${L.chapter} ${i + 1} — ${ch.title}`, 12.5, 24));
  text(L.quiz, 12.5, 24, { bold: true });
  text(L.refs, 12.5, 24, { bold: true });
  y -= 14;
  text(lang === "en" ? "How to use this book: read the chapters in order, work through the diagrams and tables, then test yourself with the exercises at the end. Each chapter ends with a summary and the key points to retain."
                     : "Comment utiliser ce livre : lisez les chapitres dans l'ordre, travaillez les diagrammes et tableaux, puis testez-vous avec les exercices de fin d'ouvrage. Chaque chapitre se termine par un résumé et les points essentiels à retenir.",
       11.5, 17);

  // ---- Intro ----
  newPage();
  text(L.intro, 20, 28, { bold: true, color: dark }); rule();
  text(book.intro, 11.5, 17);
  y -= 6; text(L.concepts, 14, 20, { bold: true, color: mid });
  table(book.concepts.map((c) => [c[`term_${lang}`], c[`def_${lang}`]]));

  // ---- Chapters ----
  book.chapters.forEach((ch, i) => {
    newPage();
    text(`${L.chapter} ${i + 1}`, 12, 18, { bold: true, color: mid });
    text(ch.title, 21, 27, { bold: true, color: dark, width: 42 });
    rule();
    text(L.objectives, 13, 19, { bold: true, color: mid });
    ch.objectives.forEach((o) => text(`•  ${o}`, 11, 16));
    y -= 8;
    const paras = ch.body.split("\n\n");
    paras.forEach((p, pi) => {
      text(p, 11.5, 17); y -= 6;
      if (pi === 0) diagram(i, lang === "en"
        ? `Figure ${i + 1}. Schematic diagnostic diagram for this chapter: relative intensity (vertical) against the governing variable (horizontal). Curves show how the regime shifts as conditions evolve; always read such diagrams together with the observations discussed in the text.`
        : `Figure ${i + 1}. Diagramme diagnostique schématique du chapitre : intensité relative (verticale) en fonction de la variable gouvernante (horizontale). Les courbes montrent comment le régime bascule quand les conditions évoluent ; lisez toujours ces diagrammes avec les observations discutées dans le texte.`);
      if (pi === 1 && i % 2 === 0) {
        text(L.concepts, 13, 19, { bold: true, color: mid });
        table(book.concepts.slice(0, 3).map((c) => [c[`term_${lang}`], c[`def_${lang}`]]));
      }
    });
    text(L.summary, 13.5, 20, { bold: true, color: mid });
    text(ch.summary, 11.5, 17); y -= 6;
    text(L.keypoints, 13.5, 20, { bold: true, color: mid });
    ch.keypoints.forEach((k) => text(`•  ${k}`, 11, 16));
  });

  // ---- Quiz + refs ----
  newPage();
  text(L.quiz, 20, 28, { bold: true, color: dark }); rule();
  book.quiz.forEach((q, i) => {
    text(`${i + 1}. ${q[`q_${lang}`]}`, 12, 18, { bold: true });
    text(`${L.answer} : ${q[`a_${lang}`]}`, 11.5, 17); y -= 10;
  });
  y -= 8; text(L.refs, 16, 24, { bold: true, color: dark }); rule();
  book.refs.forEach((r, i) => text(`[${i + 1}] ${r}`, 10.5, 15));
  if (cur) pages.push(cur);

  // ---- Assemble ----
  const objects = [];
  const pageIds = pages.map((_, i) => 5 + i * 2);
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => id + " 0 R").join(" ")}] /Count ${pages.length} >>`;
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
  pages.forEach((content, i) => {
    const pid = pageIds[i], cid = pid + 1;
    objects[pid] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${cid} 0 R >>`;
    const stream = Buffer.from(content, "latin1");
    objects[cid] = `<< /Length ${stream.length} >>\nstream\n${content}endstream`;
  });
  let pdf = "%PDF-1.4\n"; const offsets = [];
  for (let i = 1; i < objects.length; i++) {
    offsets[i] = Buffer.byteLength(pdf, "latin1");
    pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xref = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objects.length; i++) pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return { pdf: Buffer.from(pdf, "latin1"), pages: pages.length };
}
