/**
 * POST /api/revalidate — webhook de Sanity.
 * Al publicar en el Studio, Sanity llama a esta ruta y se invalida la caché
 * de contenido (`src/lib/content.ts`), así los cambios se ven al instante.
 *
 * Configuración (ver docs/PROGRESO.md → Fase 4): variable SANITY_REVALIDATE_SECRET
 * y un webhook en sanity.io/manage → API → Webhooks apuntando a /api/revalidate.
 */
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

import { CONTENT_TAG } from "@/lib/content";

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ ok: false, error: "Falta SANITY_REVALIDATE_SECRET." }, { status: 500 });
  }

  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret, true);
    if (!isValidSignature) {
      return Response.json({ ok: false, error: "Firma inválida." }, { status: 401 });
    }
    revalidateTag(CONTENT_TAG, "max");
    if (body?._type) revalidateTag(`${CONTENT_TAG}:${body._type}`, "max");
    return Response.json({ ok: true, revalidated: CONTENT_TAG, type: body?._type ?? null });
  } catch (err) {
    console.error("[revalidate]", err);
    return Response.json({ ok: false, error: "No se pudo procesar el webhook." }, { status: 400 });
  }
}
