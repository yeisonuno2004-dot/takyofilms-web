import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Ajustes del sitio",
  type: "document",
  groups: [
    { name: "home", title: "Inicio", default: true },
    { name: "about", title: "Nosotras" },
    { name: "contact", title: "Contacto" },
  ],
  fields: [
    defineField({ name: "heroTitle", title: "Título principal (Hero)", type: "string", group: "home" }),
    defineField({ name: "heroSubtitle", title: "Subtítulo (Hero)", type: "string", group: "home" }),
    defineField({ name: "manifestoText", title: "Texto del manifiesto", type: "text", rows: 4, group: "home" }),
    defineField({ name: "aboutStory", title: "Nuestra historia", type: "text", rows: 8, group: "about" }),
    defineField({
      name: "btsPhotos",
      title: "Fotos detrás de cámaras",
      type: "array",
      group: "about",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Texto alternativo", type: "string" })],
        }),
      ],
      options: { layout: "grid" },
    }),
    defineField({
      name: "values",
      title: "Valores de marca",
      type: "array",
      group: "about",
      of: [
        defineArrayMember({
          type: "object",
          name: "value",
          title: "Valor",
          fields: [
            defineField({ name: "title", title: "Título", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "description", title: "Descripción", type: "text", rows: 2 }),
          ],
        }),
      ],
    }),
    defineField({
      name: "contactEmail",
      title: "Correo oficial",
      type: "string",
      group: "contact",
      validation: (Rule) => Rule.email(),
    }),
    defineField({ name: "whatsappUrl", title: "WhatsApp (enlace wa.me)", type: "url", group: "contact" }),
    defineField({ name: "instagramUrl", title: "Instagram", type: "url", group: "contact" }),
    defineField({ name: "tiktokUrl", title: "TikTok / Vimeo", type: "url", group: "contact" }),
  ],
  preview: { prepare: () => ({ title: "Ajustes del sitio" }) },
});
