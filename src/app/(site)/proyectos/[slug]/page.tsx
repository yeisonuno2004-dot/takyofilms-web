import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BentoGallery } from "@/components/project/BentoGallery";
import { VideoPlayer } from "@/components/project/VideoPlayer";
import { CmsImage } from "@/components/ui/CmsImage";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/data/mockData";
import { categoryLabel, roleLabel } from "@/lib/categories";

const sorted = [...projects].sort((a, b) => a.order - b.order);

export function generateStaticParams() {
  return sorted.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = sorted.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.synopsis,
    openGraph: { images: project.coverImage.url.endsWith(".svg") ? undefined : [project.coverImage.url] },
  };
}

/**
 * El contenido que depende del slug va dentro de <Suspense>: así todos los
 * enlaces a proyectos comparten el mismo «shell» precargado y la navegación
 * es instantánea (Partial Prefetching). Cada slug se sigue prerenderizando.
 */
export default function ProjectPage({ params }: PageProps<"/proyectos/[slug]">) {
  return (
    <article className="min-h-svh bg-bg-deep pt-28 md:pt-36">
      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectContent params={params} />
      </Suspense>
    </article>
  );
}

function ProjectSkeleton() {
  return (
    <div aria-hidden className="mx-auto max-w-6xl animate-pulse px-6">
      <div className="h-3 w-24 rounded-full bg-bg-surface" />
      <div className="mt-10 h-3 w-40 rounded-full bg-bg-surface" />
      <div className="mt-5 h-12 w-3/4 rounded-2xl bg-bg-surface" />
      <div className="mt-14 aspect-video w-full rounded-[1.75rem] bg-bg-surface" />
    </div>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/proyectos/[slug]">["params"] }) {
  const { slug } = await params;
  const index = sorted.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = sorted[index];
  const next = sorted[(index + 1) % sorted.length];

  return (
    <>
      <header className="mx-auto max-w-6xl px-6">
        <Reveal y={16}>
          <Link
            href="/#portafolio"
            className="inline-flex items-center gap-2 font-secondary text-[10px] tracking-[0.2em] text-text-muted uppercase transition-colors hover:text-accent-warm"
          >
            <span aria-hidden>←</span> Portafolio
          </Link>
        </Reveal>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <Reveal>
            <p className="font-secondary text-[10px] tracking-[0.3em] text-accent-warm uppercase md:text-xs">
              {categoryLabel(project.category)}
              {project.year && <span className="text-text-muted"> · {project.year}</span>}
            </p>
            {/* Los títulos vienen del CMS y pueden llevar tildes: Michroma, no Null Free. */}
            <h1 className="mt-4 font-secondary text-[clamp(1.9rem,5vw,3.8rem)] leading-[1.1] text-text-light">
              {project.title}
            </h1>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5">
            <p className="line-clamp-2 font-body text-base leading-relaxed text-text-light/75 md:text-lg">
              {project.synopsis}
            </p>
            {project.roles.length > 0 && (
              <ul aria-label="Rol de la productora" className="flex flex-wrap gap-2">
                {project.roles.map((r) => (
                  <li
                    key={r}
                    className="rounded-full border border-accent-warm/40 px-3.5 py-1.5 font-secondary text-[10px] tracking-[0.15em] text-accent-warm uppercase"
                  >
                    {roleLabel(r)}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>
      </header>

      <Reveal delay={0.15} className="mx-auto mt-12 max-w-7xl px-4 md:mt-16 md:px-6">
        <VideoPlayer url={project.videoUrl} poster={project.coverImage} title={project.title} />
      </Reveal>

      {project.gallery.length > 0 && (
        <section aria-label="Galería" className="mx-auto mt-20 max-w-7xl px-4 md:mt-28 md:px-6">
          <p className="mb-6 px-2 font-secondary text-[10px] tracking-[0.3em] text-text-muted uppercase md:mb-8">
            Fotogramas y detrás de cámaras
          </p>
          <BentoGallery images={project.gallery} title={project.title} />
        </section>
      )}

      {/* Siguiente proyecto */}
      <nav aria-label="Siguiente proyecto" className="mt-24 md:mt-36">
        <Link
          href={`/proyectos/${next.slug}`}
          data-cursor="Siguiente"
          className="group relative block h-[55svh] min-h-[340px] overflow-hidden"
        >
          <CmsImage
            image={next.coverImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-50 transition-all duration-1000 ease-out group-hover:scale-105 group-hover:opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-deep via-bg-deep/40 to-bg-deep/70" />
          <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-14 md:pb-20">
            <p className="font-secondary text-[10px] tracking-[0.3em] text-accent-warm uppercase md:text-xs">
              Siguiente proyecto · {categoryLabel(next.category)}
            </p>
            <p className="mt-4 flex items-center gap-4 font-secondary text-[clamp(1.6rem,5vw,3.6rem)] leading-tight text-text-light">
              {next.title}
              <span
                aria-hidden
                className="transition-transform duration-500 group-hover:translate-x-3"
              >
                →
              </span>
            </p>
          </div>
        </Link>
      </nav>
    </>
  );
}
