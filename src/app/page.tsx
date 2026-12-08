/**
 * Página temporal de la Fase 1: muestra tokens, tipografías y datos mock.
 * Se reemplaza por el Home completo en la Fase 2.
 */
import Link from "next/link";

import { projects, services, siteSettings } from "@/data/mockData";

const swatches = [
  ["--bg-deep", "#171A3C", "bg-bg-deep"],
  ["--bg-surface", "#232451", "bg-bg-surface"],
  ["--bg-accent-dark", "#2B2B55", "bg-bg-accent-dark"],
  ["--text-muted", "#7F82A3", "bg-text-muted"],
  ["--accent-warm", "#E0CAB8", "bg-accent-warm"],
  ["--text-light", "#FFFFFF", "bg-text-light"],
] as const;

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-16 px-6 py-20">
      <header className="space-y-4">
        <p className="font-secondary text-xs tracking-[0.3em] text-accent-warm uppercase">
          Fase 1 · Base del proyecto
        </p>
        <h1 className="font-display text-5xl md:text-7xl">{siteSettings.heroTitle}</h1>
        <p className="max-w-xl text-lg text-text-muted">{siteSettings.heroSubtitle}</p>
        <Link
          href="/studio"
          className="inline-block rounded-full bg-accent-warm px-6 py-3 font-secondary text-xs tracking-widest text-bg-deep uppercase"
        >
          Abrir Studio
        </Link>
      </header>

      <section className="space-y-4">
        <h2 className="font-secondary text-sm tracking-widest text-text-muted uppercase">Paleta</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {swatches.map(([token, hex, cls]) => (
            <div key={token} className="overflow-hidden rounded-2xl border border-bg-accent-dark">
              <div className={`h-20 ${cls}`} />
              <div className="bg-bg-surface p-3 text-sm">
                <code>{token}</code> <span className="text-text-muted">{hex}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-secondary text-sm tracking-widest text-text-muted uppercase">
          Servicios (mock)
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.title} className="rounded-2xl bg-bg-surface p-5">
              <span className="font-secondary text-[10px] tracking-widest text-accent-warm uppercase">
                {s.tag}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-text-muted">{s.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-secondary text-sm tracking-widest text-text-muted uppercase">
          Proyectos (mock)
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {projects.map((p) => (
            <li key={p.slug} className="overflow-hidden rounded-2xl bg-bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.coverImage.url} alt={p.coverImage.alt ?? p.title} className="aspect-video w-full object-cover" />
              <div className="p-4">
                <p className="font-secondary text-[10px] tracking-widest text-text-muted uppercase">
                  {p.category} · {p.year}
                </p>
                <h3 className="mt-1 font-semibold">{p.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
