import { defineField, defineType } from "sanity";

export const collaboration = defineType({
  name: "collaboration",
  title: "Colaboraciones y testimonios",
  type: "document",
  fields: [
    defineField({
      name: "clientName",
      title: "Cliente",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "logo", title: "Logo", type: "image" }),
    defineField({ name: "testimonial", title: "Testimonio", type: "text", rows: 4 }),
    defineField({
      name: "authorRole",
      title: "Autor / cargo (opcional)",
      description: "Ej. «María López, directora».",
      type: "string",
    }),
    defineField({ name: "order", title: "Orden", type: "number" }),
  ],
  orderings: [{ title: "Orden manual", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "clientName", subtitle: "authorRole", media: "logo" } },
});
