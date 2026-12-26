import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
/**
 * Réception d'un PDF d'administration (protégée par ADMIN_SECRET).
 * Limite honnête : sans base de données ni stockage objet, le fichier n'est
 * pas persisté sur le serveur serverless. L'endpoint valide le PDF et renvoie
 * l'entrée de catalogue à publier via le dépôt (content-protected/ + lib/library.ts).
 */
export async function POST(req: NextRequest) {
  const adminSecret = process.env.ADMIN_SECRET;
  if (!adminSecret) return NextResponse.json({ error: "ADMIN_SECRET non configuré sur le serveur." }, { status: 503 });
  if (req.headers.get("x-admin-secret") !== adminSecret)
    return NextResponse.json({ error: "Secret administrateur invalide." }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Fichier manquant." }, { status: 400 });
  if (file.size > 15 * 1024 * 1024) return NextResponse.json({ error: "PDF trop volumineux (15 Mo max)." }, { status: 400 });
  const head = Buffer.from(await file.slice(0, 5).arrayBuffer()).toString("latin1");
  if (!head.startsWith("%PDF")) return NextResponse.json({ error: "Le fichier n'est pas un PDF valide." }, { status: 400 });
  const title = String(form?.get("title") || file.name.replace(/\.pdf$/i, ""));
  const id = title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return NextResponse.json({
    ok: true, validated: { name: file.name, size: file.size },
    publish: [
      `1. Déposez le fichier dans content-protected/${id}.pdf du dépôt GitHub.`,
      "2. Ajoutez l'entrée ci-dessous dans lib/library.ts, puis redéployez.",
    ],
    catalogEntry: { id, title, file: `${id}.pdf`, minTier: Number(form?.get("minTier") || 1) },
  });
}
