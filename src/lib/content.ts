/**
 * Capa de lectura de contenido.
 *
 * - Si Sanity está configurado (`NEXT_PUBLIC_SANITY_PROJECT_ID`), consulta los
 *   5 esquemas con GROQ (`src/sanity/lib/queries.ts`).
 * - Si Sanity no está configurado, la consulta falla o un bloque está vacío,
 *   usa automáticamente `src/data/mockData.ts` para ese bloque.
 *
 * Caché: cada función usa `"use cache"` con el perfil `minutes` (se refresca
 * en segundo plano cada minuto) y la etiqueta `sanity`. El webhook
 * `/api/revalidate` invalida esa etiqueta al publicar en el Studio para
 * que los cambios se vean al instante.
 */
import { cacheLife, cacheTag } from "next/cache";

import * as mock from "@/data/mockData";
import { client } from "@/sanity/lib/client";
import {
  COLLABORATIONS_QUERY,
  PROJECTS_QUERY,
  SERVICES_QUERY,
  SITE_SETTINGS_QUERY,
  TEAM_QUERY,
} from "@/sanity/lib/queries";
import { PROJECT_CATEGORIES, PROJECT_ROLES } from "@/sanity/schemaTypes/constants";
import type {
  Collaboration,
  ImageRef,
  Project,
  ProjectCategory,
  ProjectRole,
  Service,
  SiteSettings,
  TeamMember,
} from "@/types/content";

export const CONTENT_TAG = "sanity";

/** Ejecuta una consulta GROQ; `null` si Sanity no está configurado o falla. */
async function query<T>(groq: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(groq, params);
  } catch (err) {
    console.error("[content] Error consultando Sanity, se usan datos de respaldo:", err);
    return null;
  }
}

/* ───────────── Saneamiento (documentos a medio llenar en el Studio) ───────────── */

const CATEGORY_VALUES = new Set<string>(PROJECT_CATEGORIES.map((c) => c.value));
const ROLE_VALUES = new Set<string>(PROJECT_ROLES.map((r) => r.value));
const PLACEHOLDER: ImageRef = { url: "/placeholders/still-01.svg", alt: "" };

const validImage = (img?: Partial<ImageRef> | null): ImageRef | undefined =>
  img?.url ? { url: img.url, alt: img.alt ?? undefined } : undefined;

const validImages = (imgs?: (Partial<ImageRef> | null)[] | null): ImageRef[] =>
  (imgs ?? []).map(validImage).filter((i): i is ImageRef => !!i);

type Raw<T> = { [K in keyof T]?: T[K] | null };

function cleanProject(p: Raw<Project>): Project | null {
  if (!p.title || !p.slug || !p.category || !CATEGORY_VALUES.has(p.category)) return null;
  return {
    title: p.title,
    slug: p.slug,
    category: p.category as ProjectCategory,
    year: p.year ?? undefined,
    roles: (p.roles ?? []).filter((r): r is ProjectRole => ROLE_VALUES.has(r)),
    synopsis: p.synopsis ?? "",
    featured: !!p.featured,
    coverImage: validImage(p.coverImage) ?? PLACEHOLDER,
    hoverVideoUrl: p.hoverVideoUrl ?? undefined,
    videoUrl: p.videoUrl ?? undefined,
    gallery: validImages(p.gallery),
    order: p.order ?? 999,
  };
}

const nonEmpty = <T>(list: (T | null)[] | null | undefined): T[] | null => {
  const clean = (list ?? []).filter((x): x is T => x !== null);
  return clean.length ? clean : null;
};

/* ───────────── API pública ───────────── */

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG, `${CONTENT_TAG}:project`);
  const raw = await query<Raw<Project>[]>(PROJECTS_QUERY);
  return nonEmpty(raw?.map(cleanProject)) ?? mock.projects;
}

export async function getProject(slug: string): Promise<{ project: Project; next: Project } | null> {
  const projects = [...(await getProjects())].sort((a, b) => a.order - b.order);
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return { project: projects[index], next: projects[(index + 1) % projects.length] };
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG, `${CONTENT_TAG}:service`);
  const raw = await query<Raw<Service>[]>(SERVICES_QUERY);
  const clean = raw?.map((s) =>
    s.title ? { title: s.title, description: s.description ?? "", tag: s.tag ?? "", order: s.order ?? 999 } : null,
  );
  return nonEmpty(clean) ?? mock.services;
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG, `${CONTENT_TAG}:teamMember`);
  const raw = await query<Raw<TeamMember>[]>(TEAM_QUERY);
  const clean = raw?.map((m) =>
    m.name
      ? { name: m.name, role: m.role ?? "", bio: m.bio ?? undefined, photo: validImage(m.photo), order: m.order ?? 999 }
      : null,
  );
  return nonEmpty(clean) ?? mock.teamMembers;
}

export async function getCollaborations(): Promise<Collaboration[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG, `${CONTENT_TAG}:collaboration`);
  const raw = await query<Raw<Collaboration>[]>(COLLABORATIONS_QUERY);
  const clean = raw?.map((c) =>
    c.clientName
      ? {
          clientName: c.clientName,
          logo: validImage(c.logo),
          testimonial: c.testimonial ?? "",
          authorRole: c.authorRole ?? undefined,
          order: c.order ?? 999,
        }
      : null,
  );
  return nonEmpty(clean) ?? mock.collaborations;
}

/**
 * Ajustes del sitio: se combinan campo por campo, así cada texto o enlace
 * que el equipo deje vacío en el Studio sigue mostrando el valor de respaldo.
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG, `${CONTENT_TAG}:siteSettings`);
  const raw = await query<Raw<SiteSettings>>(SITE_SETTINGS_QUERY);
  const fallback = mock.siteSettings;
  if (!raw) return fallback;

  const text = (v: string | null | undefined, f: string) => (v && v.trim() ? v.trim() : f);
  const values = (raw.values ?? []).filter((v) => v?.title);
  const bts = validImages(raw.btsPhotos);

  return {
    heroTitle: text(raw.heroTitle, fallback.heroTitle),
    heroSubtitle: text(raw.heroSubtitle, fallback.heroSubtitle),
    manifestoText: text(raw.manifestoText, fallback.manifestoText),
    aboutStory: text(raw.aboutStory, fallback.aboutStory),
    btsPhotos: bts.length ? bts : fallback.btsPhotos,
    values: values.length ? values.map((v) => ({ title: v.title, description: v.description ?? undefined })) : fallback.values,
    contactEmail: text(raw.contactEmail, fallback.contactEmail),
    whatsappUrl: text(raw.whatsappUrl, fallback.whatsappUrl),
    instagramUrl: text(raw.instagramUrl, fallback.instagramUrl),
    tiktokUrl: text(raw.tiktokUrl, fallback.tiktokUrl),
  };
}
