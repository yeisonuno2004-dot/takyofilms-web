import { defineQuery } from "next-sanity";

/**
 * Consultas GROQ. Cada una devuelve la forma de `src/types/content.ts`:
 * las imágenes ya vienen como `{ url, alt }` (URL del CDN de Sanity).
 */

const image = (field: string) => `${field}{ "url": asset->url, alt }`;

const projectFields = /* groq */ `
  title,
  "slug": slug.current,
  category,
  year,
  "roles": coalesce(roles, []),
  "synopsis": coalesce(synopsis, ""),
  "featured": coalesce(featured, false),
  "coverImage": ${image("coverImage")},
  hoverVideoUrl,
  videoUrl,
  "gallery": coalesce(gallery[]{ "url": asset->url, alt }, []),
  "order": coalesce(order, 999)
`;

export const PROJECTS_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && defined(slug.current)]
    | order(coalesce(order, 999) asc, _createdAt desc) { ${projectFields} }
`);

export const SERVICES_QUERY = defineQuery(/* groq */ `
  *[_type == "service"] | order(coalesce(order, 999) asc, _createdAt asc) {
    title,
    "description": coalesce(description, ""),
    "tag": coalesce(tag, ""),
    "order": coalesce(order, 999)
  }
`);

export const TEAM_QUERY = defineQuery(/* groq */ `
  *[_type == "teamMember"] | order(coalesce(order, 999) asc, _createdAt asc) {
    name,
    role,
    bio,
    "photo": ${image("photo")},
    "order": coalesce(order, 999)
  }
`);

export const COLLABORATIONS_QUERY = defineQuery(/* groq */ `
  *[_type == "collaboration"] | order(coalesce(order, 999) asc, _createdAt asc) {
    clientName,
    "logo": ${image("logo")},
    "testimonial": coalesce(testimonial, ""),
    authorRole,
    "order": coalesce(order, 999)
  }
`);

export const SITE_SETTINGS_QUERY = defineQuery(/* groq */ `
  *[_type == "siteSettings"] | order(_updatedAt desc)[0] {
    heroTitle,
    heroSubtitle,
    manifestoText,
    aboutStory,
    "btsPhotos": btsPhotos[]{ "url": asset->url, alt },
    "values": values[]{ title, description },
    contactEmail,
    whatsappUrl,
    instagramUrl,
    tiktokUrl
  }
`);
