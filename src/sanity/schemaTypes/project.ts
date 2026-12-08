import { defineArrayMember, defineField, defineType } from "sanity";

import { PROJECT_CATEGORIES, PROJECT_ROLES } from "./constants";

export const project = defineType({
  name: "project",
  title: "Proyectos",
  type: "document",
  groups: [
    { name: "info", title: "Información", default: true },
    { name: "media", title: "Video e imágenes" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      group: "info",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL (slug)",
      description: "Se genera a partir del título. Pulsa «Generate».",
      type: "slug",
      group: "info",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Categoría",
      type: "string",
      group: "info",
      options: { list: [...PROJECT_CATEGORIES], layout: "radio" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "year",
      title: "Año",
      type: "number",
      group: "info",
      validation: (Rule) => Rule.integer().min(2000).max(2100),
    }),
    defineField({
      name: "roles",
      title: "Rol de la productora",
      description: "¿Qué hicimos en este proyecto?",
      type: "array",
      group: "info",
      of: [defineArrayMember({ type: "string" })],
      options: { list: [...PROJECT_ROLES], layout: "grid" },
    }),
    defineField({
      name: "synopsis",
      title: "Sinopsis",
      description: "Máximo 2 líneas (unos 200 caracteres).",
      type: "text",
      rows: 2,
      group: "info",
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "featured",
      title: "Destacado en el inicio",
      type: "boolean",
      group: "info",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Orden",
      description: "Número menor aparece primero.",
      type: "number",
      group: "info",
    }),
    defineField({
      name: "coverImage",
      title: "Imagen de portada",
      type: "image",
      group: "media",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Texto alternativo", type: "string" }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "videoUrl",
      title: "Video principal (Vimeo o YouTube)",
      type: "url",
      group: "media",
      validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "hoverVideoUrl",
      title: "Clip corto para hover (opcional)",
      description: "Enlace a un .mp4/.webm ligero de 3–5 segundos, sin sonido.",
      type: "url",
      group: "media",
      validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "gallery",
      title: "Galería (fotogramas y detrás de cámaras)",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Texto alternativo", type: "string" }),
          ],
        }),
      ],
      options: { layout: "grid" },
    }),
  ],
  orderings: [
    { title: "Orden manual", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    { title: "Año (reciente)", name: "yearDesc", by: [{ field: "year", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", category: "category", media: "coverImage", featured: "featured" },
    prepare({ title, category, media, featured }) {
      const label = PROJECT_CATEGORIES.find((c) => c.value === category)?.title;
      return {
        title: featured ? `★ ${title}` : title,
        subtitle: label,
        media,
      };
    },
  },
});
