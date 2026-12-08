import type { StructureResolver } from "sanity/structure";

/**
 * Menú lateral del Studio en español.
 * «Ajustes del sitio» es un documento único (no se pueden crear más).
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenido TAKYOFILMS")
    .items([
      S.listItem()
        .title("Ajustes del sitio")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Ajustes del sitio")),
      S.divider(),
      S.documentTypeListItem("project").title("Proyectos"),
      S.documentTypeListItem("service").title("Servicios"),
      S.documentTypeListItem("teamMember").title("Integrantes"),
      S.documentTypeListItem("collaboration").title("Colaboraciones y testimonios"),
    ]);
