// Fusionne scripts/books-data/part*.json -> lib/books-data.json,
// génère chaque PDF (EN+FR) pour vérifier pages et validité -> lib/books-meta.json
import fs from "fs";
import path from "path";
import { bookPdf } from "../lib/bookpdf.js";

const root = process.cwd();
const parts = [1, 2, 3, 4].map((n) =>
  JSON.parse(fs.readFileSync(path.join(root, `scripts/books-data/part${n}.json`), "utf8")));
const topics = parts.flat();
if (topics.length !== 20) throw new Error(`Attendu 20 sujets, reçu ${topics.length}`);
const meta = {};
for (const t of topics) {
  meta[t.slug] = {};
  for (const lang of ["en", "fr"]) {
    const { pdf, pages } = bookPdf(t, lang);
    if (!pdf.subarray(0, 5).equals(Buffer.from("%PDF-"))) throw new Error(`PDF invalide ${t.slug} ${lang}`);
    if (pages < 18) throw new Error(`Livre trop court ${t.slug} ${lang}: ${pages} pages`);
    meta[t.slug][lang] = pages;
    console.log(`${t.slug} ${lang}: ${pages} pages, ${(pdf.length / 1024).toFixed(0)} Ko`);
  }
}
fs.writeFileSync(path.join(root, "lib/books-data.json"), JSON.stringify(topics, null, 1));
fs.writeFileSync(path.join(root, "lib/books-meta.json"), JSON.stringify(meta, null, 1));
console.log("OK: 20 sujets, 40 PDF vérifiés");
