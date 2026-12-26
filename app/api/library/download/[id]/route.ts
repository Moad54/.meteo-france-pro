import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { ACCESS_COOKIE, verifyAccessToken } from "../../../../../lib/access";
import { libraryItems } from "../../../../../lib/library";
import { textPdf } from "../../../../../lib/pdfgen";
export const runtime = "nodejs";
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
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
