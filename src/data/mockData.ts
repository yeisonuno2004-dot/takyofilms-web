/**
 * Datos de respaldo (mock) para visualizar el diseño mientras el equipo
 * carga el contenido real en Sanity (/studio).
 *
 * ⚠️  Los proyectos, integrantes, testimonios y enlaces de contacto son
 *     de EJEMPLO. Los 4 servicios y los nombres de clientes son reales
 *     según el SPEC.
 */
import type {
  Collaboration,
  Project,
  Service,
  SiteSettings,
  TeamMember,
} from "@/types/content";

const still = (n: number, alt = "Fotograma de ejemplo") => ({
  url: `/placeholders/still-${String(n).padStart(2, "0")}.svg`,
  alt,
});

/* ───────────── Servicios (reales) ───────────── */
export const services: Service[] = [
  {
    title: "Producción integral de video",
    description:
      "Acompañamos tu idea de principio a fin: preproducción, rodaje y postproducción.",
    tag: "Producción",
    order: 1,
  },
  {
    title: "Edición de video y diseño sonoro",
    description:
      "Contenido vertical para TikTok e Instagram u horizontal para YouTube, con sonido que se siente.",
    tag: "Edición",
    order: 2,
  },
  {
    title: "Fotografía",
    description: "Fotografía de producto, eventos o retratos con identidad propia.",
    tag: "Fotografía",
    order: 3,
  },
  {
    title: "Cobertura audiovisual",
    description:
      "Cobertura para marcas, artistas o espacios turísticos que quieren contar su historia.",
    tag: "Cobertura",
    order: 4,
  },
];

/* ───────────── Proyectos (ejemplo) ───────────── */
export const projects: Project[] = [
  {
    title: "Raíces de Niebla",
    slug: "raices-de-niebla",
    category: "cortometrajes",
    year: 2025,
    roles: ["direccion", "camara", "edicion", "colorizacion"],
    synopsis:
      "Una joven regresa al pueblo de su abuela y descubre que la memoria también se hereda.",
    featured: true,
    coverImage: still(1, "Raíces de Niebla"),
    videoUrl: "https://vimeo.com/76979871",
    gallery: [still(2), still(3), still(4), still(5)],
    order: 1,
  },
  {
    title: "Finca La Piedra — Temporada",
    slug: "finca-la-piedra-temporada",
    category: "promocionales",
    year: 2025,
    roles: ["direccion", "camara", "edicion"],
    synopsis:
      "Pieza promocional para un espacio turístico: paisaje, ritmo lento y experiencias que se viven.",
    featured: true,
    coverImage: still(2, "Finca La Piedra"),
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    gallery: [still(1), still(3), still(6)],
    order: 2,
  },
  {
    title: "Zentia — Serie para redes",
    slug: "zentia-serie-redes",
    category: "redes-sociales",
    year: 2024,
    roles: ["camara", "edicion", "colorizacion"],
    synopsis:
      "Serie de cápsulas verticales para comunicar salud mental con cercanía y calma.",
    featured: true,
    coverImage: still(3, "Zentia serie para redes"),
    videoUrl: "https://vimeo.com/76979871",
    gallery: [still(4), still(5)],
    order: 3,
  },
  {
    title: "Izzmorph — Lanzamiento",
    slug: "izzmorph-lanzamiento",
    category: "promocionales",
    year: 2024,
    roles: ["direccion", "edicion", "colorizacion"],
    synopsis: "Video de lanzamiento con estética futurista para un artista emergente.",
    featured: true,
    coverImage: still(4, "Izzmorph lanzamiento"),
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    gallery: [still(6), still(1), still(2)],
    order: 4,
  },
  {
    title: "Café de Origen",
    slug: "cafe-de-origen",
    category: "fotos-publicidad",
    year: 2025,
    roles: ["camara", "colorizacion"],
    synopsis: "Fotografía de producto para una marca de café de especialidad.",
    featured: false,
    coverImage: still(5, "Café de Origen"),
    gallery: [still(5), still(6), still(1)],
    order: 5,
  },
  {
    title: "Detrás del Telón",
    slug: "detras-del-telon",
    category: "redes-sociales",
    year: 2025,
    roles: ["camara", "edicion"],
    synopsis: "Reels de detrás de cámaras para la temporada de una compañía de teatro.",
    featured: false,
    coverImage: still(6, "Detrás del Telón"),
    videoUrl: "https://vimeo.com/76979871",
    gallery: [still(2), still(4)],
    order: 6,
  },
];

/* ───────────── Integrantes (ejemplo) ───────────── */
export const teamMembers: TeamMember[] = [
  { name: "Integrante 1", role: "Dirección", photo: still(1), order: 1 },
  { name: "Integrante 2", role: "Cámara y fotografía", photo: still(3), order: 2 },
  { name: "Integrante 3", role: "Edición y colorización", photo: still(5), order: 3 },
];

/* ───────────── Colaboraciones (clientes reales, citas de ejemplo) ───────────── */
export const collaborations: Collaboration[] = [
  {
    clientName: "Finca La Piedra",
    testimonial:
      "Entendieron el alma del lugar y la convirtieron en imágenes que invitan a quedarse.",
    authorRole: "Equipo Finca La Piedra",
    order: 1,
  },
  {
    clientName: "Zentia Psicologia",
    testimonial:
      "Lograron comunicar un tema delicado con sensibilidad y mucha claridad.",
    authorRole: "Equipo Zentia",
    order: 2,
  },
  {
    clientName: "Izzmorph",
    testimonial: "Creatividad, puntualidad y una estética que elevó todo el lanzamiento.",
    authorRole: "Izzmorph",
    order: 3,
  },
];

/* ───────────── Ajustes del sitio ───────────── */
export const siteSettings: SiteSettings = {
  heroTitle: "TAKYOFILMS",
  heroSubtitle: "Video profesional, hecho a la medida de tu marca.",
  manifestoText:
    "Somos un colectivo audiovisual joven que cree en las historias con identidad propia. Dirigimos, filmamos, editamos y colorizamos cada pieza como si fuera la única.",
  aboutStory:
    "TAKYOFILMS nace de la necesidad de contar historias con una mirada propia.\n\nSomos un equipo que se mueve entre la ficción, la publicidad y las redes: dirigimos, filmamos, editamos y colorizamos cada pieza para que se sienta tuya. (Texto de ejemplo: reemplazar desde el Studio.)",
  btsPhotos: [still(2, "Detrás de cámaras"), still(4, "Detrás de cámaras"), still(6, "Detrás de cámaras")],
  values: [
    { title: "Historias con identidad", description: "Cada marca tiene una voz; la encontramos juntas." },
    { title: "Oficio y detalle", description: "Del guion al color, cuidamos cada fotograma." },
    { title: "Cercanía", description: "Trabajamos contigo, no solo para ti." },
  ],
  contactEmail: "hola@takyofilms.com",
  whatsappUrl: "https://wa.me/000000000",
  instagramUrl: "https://instagram.com/takyofilms",
  tiktokUrl: "https://tiktok.com/@takyofilms",
};

/* ───────────── Helpers ───────────── */
export const featuredProjects = projects.filter((p) => p.featured);

export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
