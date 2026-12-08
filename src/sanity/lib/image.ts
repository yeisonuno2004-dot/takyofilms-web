import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId, dataset });

/** Genera la URL de una imagen de Sanity: `urlFor(img).width(800).url()`. */
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
