import { createClient } from "next-sanity";

import { apiVersion, dataset, isSanityConfigured, projectId } from "../env";

/**
 * Cliente de lectura. Es `null` mientras no exista un proyecto de Sanity
 * configurado: en ese caso la web usa `src/data/mockData.ts`.
 */
export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;
