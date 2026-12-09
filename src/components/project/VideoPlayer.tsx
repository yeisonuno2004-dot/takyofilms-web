"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { CmsImage } from "@/components/ui/CmsImage";
import { parseVideoUrl } from "@/lib/video";
import type { ImageRef } from "@/types/content";

interface VideoPlayerProps {
  url?: string;
  poster: ImageRef;
  title: string;
}

/**
 * Reproductor adaptable:
 * - YouTube / Vimeo: muestra la portada y carga el embed solo al pulsar
 *   «Reproducir» (más rápido y sin cookies de terceros hasta ese momento).
 * - .mp4 / .webm: video nativo con controles.
 * - Sin video: portada con aviso elegante.
 */
export function VideoPlayer({ url, poster, title }: VideoPlayerProps) {
  const source = parseVideoUrl(url);
  const [playing, setPlaying] = useState(false);

  const frame = "relative aspect-video w-full overflow-hidden rounded-[1.75rem] bg-black shadow-2xl shadow-black/50";

  if (source?.kind === "file") {
    return (
      <div className={frame}>
        <video controls playsInline preload="metadata" poster={poster.url} className="h-full w-full object-cover">
          <source src={source.src} type={source.type} />
        </video>
      </div>
    );
  }

  return (
    <div className={frame}>
      <CmsImage image={poster} alt={title} fill priority sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />

      {source ? (
        <AnimatePresence>
          {playing ? (
            <motion.iframe
              key="player"
              src={source.embedUrl}
              title={`Video: ${title}`}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          ) : (
            <motion.button
              key="poster"
              type="button"
              onClick={() => setPlaying(true)}
              data-cursor="Reproducir"
              aria-label={`Reproducir video de ${title}`}
              className="group absolute inset-0 flex items-center justify-center bg-bg-deep/30 transition-colors hover:bg-bg-deep/10"
              exit={{ opacity: 0 }}
            >
              <span className="flex size-20 items-center justify-center rounded-full bg-accent-warm text-bg-deep shadow-xl transition-transform duration-500 group-hover:scale-110 md:size-28">
                <svg viewBox="0 0 24 24" className="ml-1 size-7 md:size-9" fill="currentColor" aria-hidden>
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </span>
              <span className="absolute bottom-5 left-5 rounded-full bg-bg-deep/70 px-4 py-2 font-secondary text-[10px] tracking-[0.2em] text-text-light uppercase backdrop-blur md:bottom-7 md:left-7">
                {source.kind === "youtube" ? "YouTube" : "Vimeo"}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      ) : (
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-bg-deep/80 via-transparent p-5 md:p-7">
          <span className="rounded-full bg-bg-deep/70 px-4 py-2 font-secondary text-[10px] tracking-[0.2em] text-text-light uppercase backdrop-blur">
            Video próximamente
          </span>
        </div>
      )}
    </div>
  );
}
