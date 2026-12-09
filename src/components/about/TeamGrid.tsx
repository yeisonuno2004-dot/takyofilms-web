import { CmsImage } from "@/components/ui/CmsImage";
import { Reveal } from "@/components/ui/Reveal";
import type { TeamMember } from "@/types/content";

export function TeamGrid({ members }: { members: TeamMember[] }) {
  const sorted = [...members].sort((a, b) => a.order - b.order);

  return (
    <section className="bg-bg-deep px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none text-text-light">EQUIPO</h2>
          <p className="mt-4 max-w-md font-body text-sm text-text-muted">
            Las personas detrás de cada plano, cada corte y cada color.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
          {sorted.map((m, i) => (
            <li key={m.name}>
              <Reveal delay={(i % 3) * 0.1}>
                <figure className="group">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-bg-surface">
                    {m.photo && (
                      <CmsImage
                        image={m.photo}
                        alt={m.name}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover grayscale-[60%] transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                      />
                    )}
                    <span className="absolute top-4 right-4 font-secondary text-xs text-text-light/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <figcaption className="mt-5 flex items-baseline justify-between gap-4">
                    <span className="font-secondary text-lg text-text-light">{m.name}</span>
                    <span className="text-right font-body text-sm text-accent-warm">{m.role}</span>
                  </figcaption>
                  {m.bio && <p className="mt-2 font-body text-sm text-text-muted">{m.bio}</p>}
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
