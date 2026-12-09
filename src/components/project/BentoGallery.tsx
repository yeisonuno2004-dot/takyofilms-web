import { CmsImage } from "@/components/ui/CmsImage";
import { Reveal } from "@/components/ui/Reveal";
import type { ImageRef } from "@/types/content";

/** Patrón de tamaños que se repite cada 6 imágenes (bento asimétrico). */
const PATTERN = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
];

export function BentoGallery({ images, title }: { images: ImageRef[]; title: string }) {
  if (images.length === 0) return null;

  return (
    <div className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 md:gap-4 lg:auto-rows-[240px]">
      {images.map((img, i) => (
        <Reveal key={`${img.url}-${i}`} delay={(i % 4) * 0.08} className={PATTERN[i % PATTERN.length]}>
          <figure className="group relative h-full w-full overflow-hidden rounded-2xl bg-bg-surface">
            <CmsImage
              image={img}
              alt={img.alt ?? `${title} — fotograma ${i + 1}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
