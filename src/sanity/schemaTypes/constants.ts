/** Opciones compartidas entre esquemas y el frontend. */
export const PROJECT_CATEGORIES = [
  { title: "Cortometrajes", value: "cortometrajes" },
  { title: "Promocionales", value: "promocionales" },
  { title: "Redes Sociales", value: "redes-sociales" },
  { title: "Fotos Publicidad", value: "fotos-publicidad" },
] as const;

export const PROJECT_ROLES = [
  { title: "Dirección", value: "direccion" },
  { title: "Cámara", value: "camara" },
  { title: "Edición", value: "edicion" },
  { title: "Colorización", value: "colorizacion" },
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]["value"];
export type ProjectRole = (typeof PROJECT_ROLES)[number]["value"];
