/**
 * Tipos del contenido que consume el frontend.
 * Reflejan los esquemas de Sanity (src/sanity/schemaTypes) pero con las
 * imágenes ya resueltas a URL, para que el diseño funcione igual con
 * `mockData.ts` (Fase 1–3) y con consultas GROQ (Fase 4).
 */
import type { ProjectCategory, ProjectRole } from "@/sanity/schemaTypes/constants";

export type { ProjectCategory, ProjectRole };

export interface ImageRef {
  url: string;
  alt?: string;
}

export interface Project {
  title: string;
  slug: string;
  category: ProjectCategory;
  year?: number;
  roles: ProjectRole[];
  synopsis: string;
  featured: boolean;
  coverImage: ImageRef;
  hoverVideoUrl?: string;
  videoUrl?: string;
  gallery: ImageRef[];
  order: number;
}

export interface Service {
  title: string;
  description: string;
  tag: string;
  order: number;
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  photo?: ImageRef;
  order: number;
}

export interface Collaboration {
  clientName: string;
  logo?: ImageRef;
  testimonial: string;
  authorRole?: string;
  order: number;
}

export interface BrandValue {
  title: string;
  description?: string;
}

export interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  manifestoText: string;
  aboutStory: string;
  btsPhotos: ImageRef[];
  values: BrandValue[];
  contactEmail: string;
  whatsappUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
}
