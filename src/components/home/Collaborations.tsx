"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { ScallopShape } from "@/components/ui/ScallopShape";
import type { Collaboration } from "@/types/content";

/** Tonos escalonados de la paleta para cada sello. */
const TONES = [
  { shape: "text-bg-surface", name: "text-accent-warm", body: "text-text-light/85", meta: "text-text-muted", bumps: 12, rotate: -4 },
  { shape: "text-accent-warm", name: "text-bg-deep", body: "text-bg-deep/85", meta: "text-bg-deep/60", bumps: 16, rotate: 3 },
  { shape: "text-bg-accent-dark", name: "text-text-light", body: "text-text-light/85", meta: "text-text-muted", bumps: 10, rotate: -2 },
] as const;

export function Collaborations({ items }: { items: Collaboration[] }) {
  const sorted = [...items].sort((a, b) => a.order - b.order);

  return (
    <section id="colaboraciones" className="relative overflow-hidden bg-bg-deep px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col gap-4 md:mb-20">
          <h2 className="font-display text-[clamp(1.9rem,7.5vw,6rem)] leading-none text-text-light">
            COLABORACIONES
          </h2>
          <p className="max-w-xs font-body text-sm text-text-muted">
            Marcas, artistas y espacios que confiaron en nuestra mirada.
          </p>
        </div>

        <ul className="grid grid-cols-1 place-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {sorted.map((c, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <motion.li
                key={c.clientName}
                className={`relative aspect-square w-full max-w-[380px] ${i === 1 ? "lg:translate-y-14" : ""}`}
                initial={{ opacity: 0, scale: 0.7, rotate: tone.rotate * 4 }}
                whileInView={{ opacity: 1, scale: 1, rotate: tone.rotate }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: "spring", stiffness: 120, damping: 16, delay: i * 0.12 }}
                whileHover={{ rotate: 0, scale: 1.03 }}
              >
                <ScallopShape bumps={tone.bumps} className={`absolute inset-0 h-full w-full ${tone.shape}`} />
                <figure className="relative flex h-full flex-col items-center justify-center px-[17%] text-center">
                  {c.logo ? (
                    <Image src={c.logo.url} alt={c.clientName} width={140} height={56} className="mb-4 h-12 w-auto object-contain" />
                  ) : (
                    <p className={`mb-4 font-secondary text-sm tracking-[0.15em] uppercase md:text-base ${tone.name}`}>
                      {c.clientName}
                    </p>
                  )}
                  <blockquote className={`font-body text-sm leading-relaxed md:text-[15px] ${tone.body}`}>
                    “{c.testimonial}”
                  </blockquote>
                  {c.authorRole && (
                    <figcaption className={`mt-4 font-secondary text-[9px] tracking-[0.2em] uppercase ${tone.meta}`}>
                      {c.authorRole}
                    </figcaption>
                  )}
                </figure>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
