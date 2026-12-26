import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { ACCESS_COOKIE, verifyAccessToken } from "../../../../../lib/access";
import { libraryItems } from "../../../../../lib/library";
import { modules } from "../../../../../lib/modules";
import { textPdf } from "../../../../../lib/pdfgen";
import { bookBySlug } from "../../../../../lib/books-server";
// @ts-ignore - générateur JS partagé
import { bookPdf } from "../../../../../lib/bookpdf.js";
export const runtime = "nodejs";
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  if (params.id.startsWith("book-")) {
    const topic = bookBySlug(params.id.slice(5));
    if (!topic) return NextResponse.json({ error: "Document introuvable." }, { status: 404 });
    const access = verifyAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
    if (!access || access.tier < topic.tier)
      return NextResponse.json({ error: "Accès réservé aux abonnés. Connectez-vous avec votre code d'accès ou choisissez une formule." }, { status: 403 });
    const lang = req.nextUrl.searchParams.get("lang") === "en" ? "en" : "fr";
    const { pdf } = bookPdf(topic, lang);
    return new NextResponse(new Uint8Array(pdf), {
      headers: { "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${topic.slug}-${lang}.pdf"`,
        "Cache-Control": "private, no-store" },
    });
  }
  if (params.id.startsWith("module-")) {
    const mod = modules.find((m) => m.slug === params.id.slice(7));
    if (!mod) return NextResponse.json({ error: "Document introuvable." }, { status: 404 });
    const access = verifyAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
    if (!access || access.tier < mod.tier)
      return NextResponse.json({ error: "Accès réservé aux abonnés." }, { status: 403 });
    const lang = req.nextUrl.searchParams.get("lang") === "en" ? "en" : "fr";
    const pdf = textPdf(mod[`title_${lang}`], `Météo France Pro · France & Europe · ${mod[`level_${lang}`]}`,
      mod.sections.map((sec) => ({ heading: sec[`heading_${lang}`], body: sec[`body_${lang}`] })));
    return new NextResponse(new Uint8Array(pdf), {
      headers: { "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="module-${mod.slug}-${lang}.pdf"`,
        "Cache-Control": "private, no-store" },
    });
  }
  const item = libraryItems.find((i) => i.id === params.id);
  if (!item) return NextResponse.json({ error: "Document introuvable." }, { status: 404 });
  const access = verifyAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
  if (!access || access.tier < item.minTier)
    return NextResponse.json({ error: "Accès réservé aux abonnés. Connectez-vous avec votre code d'accès ou choisissez une formule." }, { status: 403 });
  let pdf: Buffer;
  if (item.file) {
    const p = path.join(process.cwd(), "content-protected", path.basename(item.file));
    if (!fs.existsSync(p)) return NextResponse.json({ error: "Fichier en cours de publication." }, { status: 404 });
    pdf = fs.readFileSync(p);
  } else {
    pdf = textPdf(item.title, `${item.category} · ${item.level} · ${item.kind}`, item.sections);
  }
  return new NextResponse(new Uint8Array(pdf), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${item.id}.pdf"`, "Cache-Control": "private, no-store" },
  });
}
