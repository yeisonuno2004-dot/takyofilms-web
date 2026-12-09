import { createClient } from "next-sanity";

import { apiVersion, dataset, isSanityConfigured, projectId } from "../env";

/**
 * Cliente de lectura (solo contenido publicado). Es `null` mientras no exista
 * un proyecto de Sanity configurado: en ese caso la web usa `src/data/mockData.ts`.
 * `useCdn: false` porque Next.js ya cachea las respuestas (ver `src/lib/content.ts`)
 * y así el webhook de revalidación siempre lee datos frescos.
 */
export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: "published",
    })
  : null;
