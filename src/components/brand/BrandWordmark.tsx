import type { ReactNode } from "react";

import { LogoMark } from "./LogoMark";

interface BrandWordmarkProps {
  className?: string;
  /** Sustituye el logo (el Preloader pasa su versión animada con la clase `wordmark-mark`). */
  mark?: ReactNode;
  /** Sustituyen «TAKY» / «FILMS» (el Preloader los anima). */
  left?: ReactNode;
  right?: ReactNode;
}

/**
 * Logotipo tipográfico: TAKY + logo (en lugar de la «O») + FILMS, en Null Free.
 * El tamaño y la alineación del logo están en `.wordmark-mark` (globals.css),
 * calculados con las métricas de Null Free para que el disco ocupe la «O».
 * Se escala con `font-size` (clases `text-*`).
 */
export function BrandWordmark({ className, mark, left, right }: BrandWordmarkProps) {
  return (
    <span
      role="img"
      aria-label="TAKYOFILMS"
      className={`inline-block font-display leading-none whitespace-nowrap ${className ?? ""}`}
    >
      <span aria-hidden>{left ?? "TAKY"}</span>
      {mark ?? <LogoMark disk="deep" title="" className="wordmark-mark" />}
      <span aria-hidden>{right ?? "FILMS"}</span>
    </span>
  );
}
