/** Génération PDF texte simple (WinAnsi), sans dépendance — pour les fiches protégées. */
function esc(s: string) {
  return s.replace(/[^\x20-\x7E\xA0-\xFF]/g, (c) => ({ "—": "-", "–": "-", "’": "'", "«": '"', "»": '"', "œ": "oe", "Œ": "OE", "…": "..." } as Record<string,string>)[c] || "")
    .replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}
function wrap(text: string, width = 92): string[] {
  const out: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const w of para.split(/\s+/)) {
      if ((line + " " + w).trim().length > width) { out.push(line.trim()); line = w; }
      else line += " " + w;
    }
    out.push(line.trim());
  }
  return out;
}
export function textPdf(title: string, subtitle: string, sections: { heading: string; body: string }[]): Buffer {
  const lines: { t: string; size: number; gap: number }[] = [
    { t: "Météo France Pro — Bibliothèque des abonnés", size: 10, gap: 26 },
    ...wrap(title, 55).map((t) => ({ t, size: 19, gap: 24 })),
    { t: subtitle, size: 11, gap: 30 },
  ];
  for (const s of sections) {
    lines.push({ t: s.heading, size: 14, gap: 22 });
    for (const l of wrap(s.body)) lines.push({ t: l, size: 11, gap: 15 });
    lines.push({ t: "", size: 11, gap: 12 });
  }
  const perPage = 44, pages: string[] = [];
  for (let i = 0; i < lines.length; i += perPage) {
    let y = 800, content = "";
    for (const l of lines.slice(i, i + perPage)) {
      if (l.t) content += `BT /F1 ${l.size} Tf 48 ${y} Td (${esc(l.t)}) Tj ET\n`;
      y -= l.gap;
    }
    pages.push(content);
  }
  const objects: string[] = [];
  const pageIds = pages.map((_, i) => 4 + i * 2);
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => id + " 0 R").join(" ")}] /Count ${pages.length} >>`;
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  pages.forEach((content, i) => {
    const pid = pageIds[i], cid = pid + 1;
    objects[pid] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${cid} 0 R >>`;
    const stream = Buffer.from(content, "latin1");
    objects[cid] = `<< /Length ${stream.length} >>\nstream\n${content}endstream`;
  });
  let pdf = "%PDF-1.4\n"; const offsets: number[] = [];
  for (let i = 1; i < objects.length; i++) {
    offsets[i] = Buffer.byteLength(pdf, "latin1");
    pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xref = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objects.length; i++) pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, "latin1");
}
