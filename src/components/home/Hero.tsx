"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

import { AtmosphereBg } from "@/components/brand/AtmosphereBg";
import { BrandWordmark } from "@/components/brand/BrandWordmark";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { categoryLabel } from "@/lib/categories";
import { usePreloaderDone } from "@/lib/preloader";
import type { Project } from "@/types/content";

/** Posición, tamaño y profundidad de cada tarjeta flotante. */
const SLOTS = [
  { className: "top-[13%] left-[4%] w-[34vw] md:top-[16%] md:left-[6%] md:w-[16vw]", depth: 0.7, rotate: -6, float: 7 },
  { className: "bottom-[12%] left-[8%] w-[30vw] md:bottom-[10%] md:left-[13%] md:w-[14vw]", depth: 1.2, rotate: 4, float: 9 },
  { className: "top-[11%] right-[5%] w-[32vw] md:top-[13%] md:right-[8%] md:w-[15vw]", depth: 0.9, rotate: 5, float: 8 },
  { className: "bottom-[14%] right-[6%] w-[36vw] md:bottom-[12%] md:right-[12%] md:w-[17vw]", depth: 1.4, rotate: -4, float: 10 },
  { className: "hidden md:block top-[42%] left-[-2%] w-[13vw]", depth: 0.4, rotate: 8, float: 11 },
  { className: "hidden md:block top-[44%] right-[-1%] w-[12vw]", depth: 0.5, rotate: -7, float: 6 },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

interface HeroProps {
  title: string;
  subtitle: string;
  projects: Project[];
}

export function Hero({ title, subtitle, projects }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const ready = usePreloaderDone();

  // Parallax con el puntero (−0.5 … 0.5), suavizado con resortes.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const mx = useSpring(px, { stiffness: 60, damping: 20 });
  const my = useSpring(py, { stiffness: 60, damping: 20 });

  // Parallax con el scroll.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const cards = projects.slice(0, SLOTS.length);

  return (
    <section
      id="inicio"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative isolate flex h-svh min-h-[600px] items-center justify-center overflow-hidden bg-bg-deep"
    >
      {/* Fondo atmosférico con parallax lento */}
      <motion.div style={{ y: bgY, scale: 1.08 }} className="absolute inset-0 -z-10">
        <AtmosphereBg opacity={0.4} priority />
      </motion.div>

      {cards.map((project, i) => (
        <FloatingCard
          key={project.slug}
          project={project}
          slot={SLOTS[i]}
          index={i}
          ready={ready}
          mx={mx}
          my={my}
          scroll={scrollYProgress}
        />
      ))}

      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="pointer-events-none relative z-20 flex flex-col items-center px-6 text-center"
      >
        <motion.p
          className="mb-5 font-secondary text-[10px] tracking-[0.4em] text-accent-warm uppercase md:text-xs"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        >
          Colectivo audiovisual
        </motion.p>
        <h1 className="-my-[0.12em] overflow-hidden font-display text-[clamp(2.75rem,11vw,10rem)] leading-[0.9] tracking-wide text-text-light">
          <motion.span
            className="block pt-[0.12em] pb-[0.2em]"
            initial={{ y: "105%" }}
            animate={ready ? { y: "0%" } : {}}
            transition={{ duration: 1.1, ease: EASE }}
          >
            {/* Si el título del CMS es la marca, se usa el logotipo con el logo en la «O». */}
            {isBrandTitle(title) ? <BrandWordmark /> : title}
          </motion.span>
        </h1>
        <motion.p
          className="mt-6 max-w-xl font-body text-base text-text-light/75 md:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
        >
          {subtitle}
        </motion.p>
        <motion.div
          className="pointer-events-auto mt-9 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
        >
          <Link
            href="#portafolio"
            data-cursor="Ver reel"
            className="rounded-full bg-accent-warm px-7 py-3.5 font-secondary text-[11px] tracking-[0.18em] text-bg-deep uppercase transition-transform hover:scale-[1.04]"
          >
            Ver reel
          </Link>
          <Link
            href="#servicios"
            data-cursor="Explorar"
            className="rounded-full border border-text-light/25 px-7 py-3.5 font-secondary text-[11px] tracking-[0.18em] text-text-light uppercase transition-colors hover:border-accent-warm hover:text-accent-warm"
          >
            Explorar
          </Link>
        </motion.div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.2 }}
      >
        <span className="font-secondary text-[9px] tracking-[0.3em] text-text-muted uppercase">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-text-muted to-transparent" />
      </motion.div>
    </section>
  );
}

interface FloatingCardProps {
  project: Project;
  slot: (typeof SLOTS)[number];
  index: number;
  ready: boolean;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  scroll: MotionValue<number>;
}

function FloatingCard({ project, slot, index, ready, mx, my, scroll }: FloatingCardProps) {
  const strength = 60 * slot.depth;
  const x = useTransform(mx, (v) => v * -strength);
  const pointerY = useTransform(my, (v) => v * -strength);
  const scrollY = useTransform(scroll, [0, 1], [0, -260 * slot.depth]);
  const y = useTransform(() => pointerY.get() + scrollY.get());

  return (
    <motion.div
      className={`absolute ${slot.className}`}
      style={{ x, y, zIndex: Math.round(slot.depth * 10) }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85, rotate: slot.rotate * 2 }}
        animate={ready ? { opacity: 1, scale: 1, rotate: slot.rotate } : {}}
        transition={{ duration: 1.2, delay: 0.15 + index * 0.08, ease: EASE }}
      >
        <div className="float-y" style={{ "--float-duration": `${slot.float}s` } as React.CSSProperties}>
          <Link
            href={`/proyectos/${project.slug}`}
            data-cursor="Ver reel"
            className="group block overflow-hidden rounded-2xl border border-white/10 bg-bg-surface opacity-70 shadow-2xl shadow-black/40 transition-[opacity,transform] duration-500 hover:scale-[1.04] hover:opacity-100"
          >
            <ProjectMedia
              image={project.coverImage}
              hoverVideoUrl={project.hoverVideoUrl}
              sizes="(min-width: 768px) 17vw, 36vw"
              className="aspect-[4/3]"
              priority={index < 4}
            />
            <div className="hidden items-center justify-between gap-2 px-3 py-2 md:flex">
              <span className="truncate font-body text-xs text-text-light">{project.title}</span>
              <span className="shrink-0 font-secondary text-[8px] tracking-[0.15em] text-text-muted uppercase">
                {categoryLabel(project.category)}
              </span>
            </div>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

const isBrandTitle = (t: string) => t.replace(/\s+/g, "").toUpperCase() === "TAKYOFILMS";
