import { Reveal } from "@/components/ui/Reveal";
import type { BrandValue } from "@/types/content";

/** Lista numerada minimalista (01, 02, 03) con realce al pasar el cursor. */
export function ValuesList({ values }: { values: BrandValue[] }) {
  return (
    <section className="bg-bg-deep px-6 pb-24 md:pb-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none text-text-light">VALORES</h2>
        </Reveal>

        <ol className="mt-12 border-b border-white/10 md:mt-16">
          {values.map((v, i) => (
            <li key={v.title}>
              <Reveal delay={i * 0.08}>
                <div className="group relative grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 overflow-hidden border-t border-white/10 py-8 md:grid-cols-[6rem_1fr_1fr] md:items-center md:py-10">
                  {/* Barrido de color en hover */}
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-0 origin-left scale-x-0 bg-bg-surface transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                  <span className="relative font-secondary text-sm text-text-muted transition-colors duration-300 group-hover:text-accent-warm md:pl-4 md:text-base">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="relative font-secondary text-xl text-text-light transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-3xl">
                    {v.title}
                  </h3>
                  {v.description && (
                    <p className="relative col-start-2 font-body text-sm text-text-muted transition-colors duration-300 group-hover:text-text-light/85 md:col-start-3 md:pr-4 md:text-base">
                      {v.description}
                    </p>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
