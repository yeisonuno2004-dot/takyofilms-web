"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

const DISCIPLINES = [
  { label: "Dirección", className: "md:top-[8%] md:left-[6%]", rotate: -8, tone: "bg-bg-deep text-accent-warm" },
  { label: "Cámara", className: "md:top-[14%] md:right-[8%]", rotate: 6, tone: "bg-text-light text-bg-deep" },
  { label: "Edición", className: "md:bottom-[14%] md:left-[10%]", rotate: 5, tone: "bg-bg-surface text-text-light" },
  { label: "Colorización", className: "md:bottom-[9%] md:right-[6%]", rotate: -5, tone: "bg-bg-deep text-text-light" },
] as const;

/** Bloque claro de alto contraste: el texto se revela palabra por palabra con el scroll. */
export function Manifesto({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");

  return (
    <section
      id="manifiesto"
      className="relative overflow-hidden bg-accent-warm px-6 py-28 text-bg-deep md:py-44"
    >
      <p className="mb-10 text-center font-secondary text-[10px] tracking-[0.4em] text-bg-deep/60 uppercase md:mb-14">
        Manifiesto
      </p>

      <p
        ref={ref}
        className="relative z-10 mx-auto max-w-4xl text-center font-body text-[clamp(1.6rem,4.2vw,3.4rem)] leading-[1.15] font-medium tracking-tight"
      >
        {words.map((word, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}
          </Word>
        ))}
      </p>

      {/* Etiquetas flotantes: alrededor del texto en escritorio, en fila en móvil */}
      <ul className="mt-12 flex flex-wrap justify-center gap-3 md:mt-0">
        {DISCIPLINES.map((d, i) => (
          <motion.li
            key={d.label}
            className={`md:absolute ${d.className}`}
            initial={{ opacity: 0, scale: 0.4, rotate: 0, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, rotate: d.rotate, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.15 * i }}
            whileHover={{ scale: 1.08, rotate: 0 }}
          >
            <span
              className={`inline-block rounded-full px-5 py-3 font-secondary text-[11px] tracking-[0.15em] uppercase shadow-lg shadow-bg-deep/20 md:px-6 md:text-xs ${d.tone}`}
            >
              {d.label}
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}
