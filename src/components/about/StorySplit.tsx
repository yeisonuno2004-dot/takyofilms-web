import { CmsImage } from "@/components/ui/CmsImage";
import { Reveal } from "@/components/ui/Reveal";
import type { ImageRef } from "@/types/content";

/** Bloque 50/50: historia del colectivo + fotos detrás de cámaras. */
export function StorySplit({ story, photos }: { story: string; photos: ImageRef[] }) {
  const paragraphs = story.split(/\n{2,}/).filter(Boolean);
  const [main, ...rest] = photos;

  return (
    <section className="bg-accent-warm px-6 py-24 text-bg-deep md:py-36">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:items-center md:gap-20">
        <Reveal>
          <p className="font-secondary text-[10px] tracking-[0.4em] text-bg-deep/60 uppercase">Nuestra historia</p>
          <div className="mt-8 space-y-5 font-body text-lg leading-relaxed md:text-xl">
            {paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-[1.35em] leading-snug font-medium" : "text-bg-deep/80"}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        {main && (
          <div className={`grid gap-3 md:gap-4 ${rest.length ? "aspect-[4/3] grid-cols-2 grid-rows-2" : "aspect-video"}`}>
            <Reveal className={`relative overflow-hidden rounded-2xl ${rest.length ? "row-span-2" : "h-full"}`}>
              <CmsImage image={main} alt={main.alt ?? "Detrás de cámaras"} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
            </Reveal>
            {rest.slice(0, 2).map((img, i) => (
              <Reveal
                key={i}
                delay={0.12 * (i + 1)}
                className={`relative overflow-hidden rounded-2xl ${rest.length === 1 ? "row-span-2" : ""}`}
              >
                <CmsImage image={img} alt={img.alt ?? "Detrás de cámaras"} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
