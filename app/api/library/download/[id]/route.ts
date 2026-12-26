import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { ACCESS_COOKIE, verifyAccessToken, hasItem } from "../../../../../lib/access";
import { levelByKey } from "../../../../../lib/shop";
import { libraryItems } from "../../../../../lib/library";
import { modules } from "../../../../../lib/modules";
import { textPdf } from "../../../../../lib/pdfgen";
import { bookBySlug } from "../../../../../lib/books-server";
import { ADMIN_COOKIE, verifyAdminSession } from "../../../../../lib/admin-session";
// @ts-ignore - générateur JS partagé
import { bookPdf } from "../../../../../lib/bookpdf.js";
export const runtime = "nodejs";
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  // Lecture en ligne uniquement : le téléchargement PDF est supprimé pour les clients.
  // Seule la session administrateur (propriétaire) peut encore générer le fichier.
  if (!verifyAdminSession(req.cookies.get(ADMIN_COOKIE)?.value))
    return NextResponse.json({ error: "Lecture en ligne uniquement — le téléchargement PDF n'est pas disponible. Lisez ce contenu dans votre espace client." }, { status: 403 });
  if (params.id.startsWith("book-")) {
    const topic = bookBySlug(params.id.slice(5));
    if (!topic) return NextResponse.json({ error: "Document introuvable." }, { status: 404 });
    const access = verifyAdminSession(req.cookies.get(ADMIN_COOKIE)?.value) ? { v: 1 as const, plan: "ADMIN", tier: 3, iat: 0, exp: 9999999999, cid: "admin", items: [] as string[] } : verifyAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
    const lvl = levelByKey(req.nextUrl.searchParams.get("level"));
    const lang0 = req.nextUrl.searchParams.get("lang") === "en" ? "en" : "fr";
    if (!access || (access.tier < lvl.tier && !hasItem(access, `book:${topic.slug}:${lvl.key}:${lang0}`)))
      return NextResponse.json({ error: "Accès réservé aux abonnés. Connectez-vous avec votre code d'accès ou choisissez une formule." }, { status: 403 });
    const lang = req.nextUrl.searchParams.get("lang") === "en" ? "en" : "fr";
    const { pdf } = bookPdf(topic, lang, lvl.key);
    return new NextResponse(new Uint8Array(pdf), {
      headers: { "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${topic.slug}-${lvl.key}-${lang}.pdf"`,
        "Cache-Control": "private, no-store" },
    });
  }
  if (params.id.startsWith("module-")) {
    const mod = modules.find((m) => m.slug === params.id.slice(7));
    if (!mod) return NextResponse.json({ error: "Document introuvable." }, { status: 404 });
    const access = verifyAdminSession(req.cookies.get(ADMIN_COOKIE)?.value) ? { v: 1 as const, plan: "ADMIN", tier: 3, iat: 0, exp: 9999999999, cid: "admin", items: [] as string[] } : verifyAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
    const lvl = levelByKey(req.nextUrl.searchParams.get("level"));
    const lang0 = req.nextUrl.searchParams.get("lang") === "en" ? "en" : "fr";
    if (!access || (access.tier < lvl.tier && !hasItem(access, `module:${mod.slug}:${lvl.key}:${lang0}`)))
      return NextResponse.json({ error: "Accès réservé aux abonnés." }, { status: 403 });
    const lang = req.nextUrl.searchParams.get("lang") === "en" ? "en" : "fr";
    const baseSecs = mod.sections.map((sec) => ({ heading: sec[`heading_${lang}`], body: sec[`body_${lang}`] }));
    const secs = lvl.key === "debutant" ? baseSecs.slice(0, 1)
      : lvl.key === "intermediaire" ? baseSecs
      : [...baseSecs, { heading: lang === "en" ? "Advanced analysis, thresholds and case work" : "Analyse avancée, seuils et étude de cas",
          body: lang === "en" ? "Advanced level: quantify uncertainty with ensembles, compare ECMWF/GFS/ICON run-to-run consistency, state warning thresholds explicitly, and defend a forecast scenario with alternatives. Worked method: analyse the synoptic regime, identify mesoscale ingredients, cross-check satellite/radar observations, then communicate risk with a confidence level." : "Niveau avancé : quantifiez l'incertitude avec les ensembles, comparez la cohérence ECMWF/GFS/ICON d'un run à l'autre, énoncez explicitement les seuils de vigilance et défendez un scénario de prévision avec ses alternatives. Méthode : régime synoptique, ingrédients de méso-échelle, recoupement satellite/radar, puis communication du risque avec niveau de confiance." }];
    const pdf = textPdf(`${mod[`title_${lang}`]} — ${lvl.key}`, `Météo France Pro · France & Europe · ${lvl.key}`, secs);
    return new NextResponse(new Uint8Array(pdf), {
      headers: { "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="module-${mod.slug}-${lvl.key}-${lang}.pdf"`,
        "Cache-Control": "private, no-store" },
    });
  }
  const item = libraryItems.find((i) => i.id === params.id);
  if (!item) return NextResponse.json({ error: "Document introuvable." }, { status: 404 });
  const access = verifyAdminSession(req.cookies.get(ADMIN_COOKIE)?.value) ? { v: 1 as const, plan: "ADMIN", tier: 3, iat: 0, exp: 9999999999, cid: "admin", items: [] as string[] } : verifyAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
  const lvl = levelByKey(req.nextUrl.searchParams.get("level"));
  if (!access || (access.tier < lvl.tier && !hasItem(access, `doc:${item.id}:${lvl.key}:fr`)))
    return NextResponse.json({ error: "Accès réservé aux abonnés. Connectez-vous avec votre code d'accès ou choisissez une formule." }, { status: 403 });
  let pdf: Buffer;
  if (item.file) {
    const p = path.join(process.cwd(), "content-protected", path.basename(item.file));
    if (!fs.existsSync(p)) return NextResponse.json({ error: "Fichier en cours de publication." }, { status: 404 });
    pdf = fs.readFileSync(p);
  } else {
    const secs = lvl.key === "debutant" ? item.sections.slice(0, 1) : lvl.key === "intermediaire" ? item.sections
      : [...item.sections, { heading: "Analyse avancée et étude de cas", body: "Niveau avancé : appliquez ce document à une situation réelle France/Europe, comparez ECMWF, GFS et ICON, quantifiez l'incertitude avec les ensembles, énoncez les seuils de vigilance et justifiez votre scénario de prévision avec ses alternatives." }];
    pdf = textPdf(`${item.title} — ${lvl.key}`, `${item.category} · ${lvl.key} · ${item.kind}`, secs);
  }
  return new NextResponse(new Uint8Array(pdf), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${item.id}.pdf"`, "Cache-Control": "private, no-store" },
  });
}
