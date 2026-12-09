import Image, { type ImageProps } from "next/image";

import type { ImageRef } from "@/types/content";

type CmsImageProps = Omit<ImageProps, "src" | "alt"> & { image: ImageRef; alt?: string };

/**
 * `next/image` para imágenes del contenido. Los SVG de ejemplo (mockData)
 * se sirven sin optimizar; las fotos reales de Sanity sí se optimizan.
 */
export function CmsImage({ image, alt, ...props }: CmsImageProps) {
  return (
    <Image
      src={image.url}
      alt={alt ?? image.alt ?? ""}
      unoptimized={image.url.endsWith(".svg")}
      {...props}
    />
  );
}
