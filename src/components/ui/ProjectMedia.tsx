"use client";

import Image from "next/image";
import { useRef } from "react";

import type { ImageRef } from "@/types/content";

interface ProjectMediaProps {
  image: ImageRef;
  hoverVideoUrl?: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/**
 * Miniatura de proyecto. Si hay `hoverVideoUrl`, reproduce el clip en bucle
 * silencioso al pasar el cursor (o al tocar en móvil).
 */
export function ProjectMedia({ image, hoverVideoUrl, sizes, className, priority }: ProjectMediaProps) {
  const video = useRef<HTMLVideoElement>(null);

  const play = () => {
    video.current?.play().catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <div
      className={`group/media relative overflow-hidden ${className ?? ""}`}
      onPointerEnter={hoverVideoUrl ? play : undefined}
      onPointerLeave={hoverVideoUrl ? stop : undefined}
    >
      <Image
        src={image.url}
        alt={image.alt ?? ""}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={image.url.endsWith(".svg")}
        className="object-cover transition-transform duration-700 ease-out group-hover/media:scale-105"
      />
      {hoverVideoUrl && (
        <video
          ref={video}
          src={hoverVideoUrl}
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover/media:opacity-100"
        />
      )}
    </div>
  );
}
