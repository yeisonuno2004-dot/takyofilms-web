/**
 * Variables de entorno de Sanity.
 * Se definen en `.env.local` (ver `.env.local.example`).
 */
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

/** `true` cuando ya existe un proyecto de Sanity configurado. */
export const isSanityConfigured = /^[a-z0-9-]+$/.test(projectId);
