"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import type { Service } from "@/types/content";

/**
 * Recorrido horizontal: la sección queda fija (sticky) y el scroll vertical
 * desplaza las tarjetas en horizontal. Una línea curva las conecta y se
 * dibuja a medida que avanza el recorrido.
 */
/** Cuánto scroll vertical consume cada píxel de recorrido horizontal. */
const SCROLL_FACTOR = 1.6;

export function Services({ services }: { services: Service[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  // Distancia horizontal a recorrer = ancho del carril − ancho de la ventana.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    // El carril cambia de ancho (ResizeObserver) y la ventana también al
    // redimensionar o rotar la pantalla (resize).
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const x = useTransform(progress, [0, 1], [0, -distance]);
  const line = useTransform(progress, [0, 0.9], [0, 1]);

  const sorted = [...services].sort((a, b) => a.order - b.order);

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="relative bg-bg-deep"
      style={{ height: `calc(100svh + ${Math.round(distance * SCROLL_FACTOR)}px)` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-10 flex w-full max-w-6xl items-end justify-between gap-6 px-6 md:mb-14">
          <h2 className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none text-text-light">
            SERVICIOS
          </h2>
          <p className="hidden max-w-xs font-body text-sm text-text-muted md:block">
            Del guion a la entrega final: todo lo que tu marca necesita para contar su historia.
          </p>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="relative flex w-max items-center gap-8 px-6 md:gap-16 md:px-[8vw]">
          {/* Línea curva conectora */}
          <svg
            className="pointer-events-none absolute inset-x-0 top-1/2 h-40 w-full -translate-y-1/2"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M0 50 C 80 5, 170 5, 250 50 S 420 95, 500 50 S 670 5, 750 50 S 920 95, 1000 50"
              fill="none"
              stroke="#7F82A3"
              strokeOpacity={0.25}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              strokeDasharray="4 6"
            />
            <motion.path
              d="M0 50 C 80 5, 170 5, 250 50 S 420 95, 500 50 S 670 5, 750 50 S 920 95, 1000 50"
              fill="none"
              stroke="#E0CAB8"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: line }}
            />
          </svg>

          {sorted.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const tilt = index % 2 === 0 ? -3 : 3;
  const lift = index % 2 === 0 ? "md:-translate-y-8" : "md:translate-y-8";

  return (
    <motion.article
      className={`relative z-10 flex h-[50svh] max-h-[400px] min-h-[320px] w-[78vw] shrink-0 flex-col justify-between rounded-[2rem] border border-white/10 p-7 sm:w-[360px] md:w-[400px] md:p-9 ${lift} ${
        index % 2 === 0 ? "bg-bg-surface" : "bg-bg-accent-dark"
      }`}
      style={{ rotate: tilt }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      data-cursor="Explorar"
    >
      <div className="flex items-start justify-between">
        <span className="rounded-full border border-accent-warm/40 px-3 py-1.5 font-secondary text-[10px] tracking-[0.2em] text-accent-warm uppercase">
          {service.tag}
        </span>
        <span className="font-secondary text-sm text-text-muted">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div>
        <h3 className="font-secondary text-xl leading-snug text-text-light md:text-2xl">{service.title}</h3>
        <p className="mt-4 font-body text-sm leading-relaxed text-text-light/70 md:text-base">{service.description}</p>
      </div>
    </motion.article>
  );
}
