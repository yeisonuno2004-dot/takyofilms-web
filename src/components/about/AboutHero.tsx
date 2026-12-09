import { CmsImage } from "@/components/ui/CmsImage";
import { Reveal } from "@/components/ui/Reveal";
import type { ImageRef } from "@/types/content";

/** Hero de /nosotras: mosaico tenue de proyectos en movimiento lento + titular. */
export function AboutHero({ images, tagline }: { images: ImageRef[]; tagline: string }) {
  // Dos filas que se desplazan en sentidos opuestos (reutiliza el marquee del Home).
  const rowA = [...images, ...images];
  const rowB = [...images].reverse();
  const rowBLoop = [...rowB, ...rowB];

  return (
    <section className="relative isolate flex min-h-[88svh] items-center justify-center overflow-hidden bg-bg-deep px-6 pt-28 pb-16">
      <div aria-hidden className="absolute inset-0 -z-10 flex -rotate-6 scale-125 flex-col justify-center gap-4 opacity-30">
        {[{ row: rowA, dir: "left" }, { row: rowBLoop, dir: "right" }, { row: rowA, dir: "left" }].map(({ row, dir }, r) => (
          <div key={r} className="overflow-hidden">
            <ul
              className="marquee-track flex w-max gap-4"
              data-direction={dir}
              style={{ "--marquee-duration": "90s" } as React.CSSProperties}
            >
              {row.map((img, i) => (
                <li key={i} className="relative aspect-video w-[45vw] shrink-0 overflow-hidden rounded-xl md:w-[22vw]">
                  <CmsImage image={img} alt="" fill sizes="(min-width: 768px) 22vw, 45vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(23,26,60,0.85)_0%,rgba(23,26,60,0.97)_70%)]" />

      <div className="text-center">
        <Reveal y={16}>
          <p className="font-secondary text-[10px] tracking-[0.4em] text-accent-warm uppercase md:text-xs">
            Sobre el colectivo
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-6 font-display text-[clamp(3rem,13vw,11rem)] leading-[0.9] text-text-light">NOSOTRAS</h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-2xl font-secondary text-[clamp(1rem,2.2vw,1.5rem)] leading-snug text-text-light/85">
            {tagline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
