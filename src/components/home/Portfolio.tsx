"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { categoryLabel, PROJECT_CATEGORIES } from "@/lib/categories";
import type { Project, ProjectCategory } from "@/types/content";

type Filter = ProjectCategory | "todos";

/** Cantidad mínima de tarjetas por fila para que el marquee llene la pantalla. */
const MIN_PER_ROW = 6;

function fill(items: Project[]) {
  if (items.length === 0) return [];
  const out: Project[] = [];
  while (out.length < MIN_PER_ROW) out.push(...items);
  return out;
}

export function Portfolio({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("todos");

  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const visible = filter === "todos" ? sorted : sorted.filter((p) => p.category === filter);
  const rowA = fill(visible);
  const rowB = fill([...visible].reverse());

  const filters: { value: Filter; label: string; count: number }[] = [
    { value: "todos", label: "Todos", count: projects.length },
    ...PROJECT_CATEGORIES.map((c) => ({
      value: c.value,
      label: c.title,
      count: projects.filter((p) => p.category === c.value).length,
    })),
  ];

  return (
    <section id="portafolio" className="overflow-hidden bg-bg-deep py-24 md:py-36">
      <div className="mx-auto mb-10 flex max-w-6xl flex-col gap-8 px-6 md:mb-14">
        <h2 className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none text-text-light">PORTAFOLIO</h2>

        <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={active}
                disabled={f.count === 0}
                onClick={() => setFilter(f.value)}
                className={`relative rounded-full border px-4 py-2 font-secondary text-[10px] tracking-[0.15em] uppercase transition-colors disabled:opacity-30 ${
                  active
                    ? "border-accent-warm text-bg-deep"
                    : "border-text-light/20 text-text-light/80 hover:border-accent-warm hover:text-accent-warm"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-filter"
                    className="absolute inset-0 -z-0 rounded-full bg-accent-warm"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">
                  {f.label} <span className="opacity-60">{f.count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35 }}
          className="space-y-5 md:space-y-7"
        >
          <MarqueeRow items={rowA} direction="left" />
          <MarqueeRow items={rowB} direction="right" />
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function MarqueeRow({ items, direction }: { items: Project[]; direction: "left" | "right" }) {
  // Se duplica la lista para que el bucle (−50 %) sea continuo.
  const loop = [...items, ...items];
  return (
    <div className="marquee [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        className="marquee-track flex w-max gap-5 md:gap-7"
        data-direction={direction}
        style={{ "--marquee-duration": `${items.length * 7}s` } as React.CSSProperties}
      >
        {loop.map((p, i) => (
          <li key={`${p.slug}-${i}`} aria-hidden={i >= items.length || undefined}>
            <ProjectCard project={p} focusable={i < items.length} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project, focusable }: { project: Project; focusable: boolean }) {
  return (
    <Link
      href={`/proyectos/${project.slug}`}
      data-cursor="Ver reel"
      tabIndex={focusable ? undefined : -1}
      className="group block w-[68vw] sm:w-[340px] md:w-[400px]"
    >
      <ProjectMedia
        image={project.coverImage}
        hoverVideoUrl={project.hoverVideoUrl}
        sizes="(min-width: 768px) 400px, 68vw"
        className="aspect-video rounded-2xl bg-bg-surface"
      />
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="truncate font-body text-base font-medium text-text-light transition-colors group-hover:text-accent-warm">
          {project.title}
        </h3>
        <span className="shrink-0 font-secondary text-[9px] tracking-[0.15em] text-text-muted uppercase">
          {categoryLabel(project.category)}
        </span>
      </div>
    </Link>
  );
}
