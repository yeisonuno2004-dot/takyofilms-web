import { defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "Servicios",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "description", title: "Descripción", type: "text", rows: 3 }),
    defineField({
      name: "tag",
      title: "Etiqueta",
      description: "Palabra corta, ej. «Producción», «Edición».",
      type: "string",
    }),
    defineField({ name: "order", title: "Orden", type: "number" }),
  ],
  orderings: [{ title: "Orden manual", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "tag" } },
});
