import Image from "next/image";

import inicioBg from "../../../public/recursos/inicio-bg.png";

interface AtmosphereBgProps {
  /** Opacidad de la imagen (0–1). Baja para no competir con el contenido. */
  opacity?: number;
  priority?: boolean;
  className?: string;
}

/**
 * Fondo atmosférico de marca (`/recursos/inicio-bg.png`) con viñeta que se
 * funde a #171A3C en los bordes para mantener el contraste del texto.
 * Debe ir dentro de un contenedor `relative isolate`.
 */
export function AtmosphereBg({ opacity = 0.35, priority, className }: AtmosphereBgProps) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className ?? ""}`}>
      <Image
        src={inicioBg}
        alt=""
        fill
        priority={priority}
        placeholder="blur"
        sizes="100vw"
        className="object-cover"
        style={{ opacity }}
      />
      {/* Viñeta radial + degradados arriba/abajo hacia el color de fondo */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(23,26,60,0)_25%,rgba(23,26,60,0.75)_70%,#171A3C_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#171A3C_0%,rgba(23,26,60,0)_22%,rgba(23,26,60,0)_72%,#171A3C_100%)]" />
    </div>
  );
}
