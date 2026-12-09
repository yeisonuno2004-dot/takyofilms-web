import { useId } from "react";

import {
  LOGO_CENTER,
  LOGO_DISK_R,
  LOGO_INNER_PATH,
  LOGO_MASK_R,
  LOGO_ORBIT_PATH,
  LOGO_VIEWBOX,
} from "./logoPaths";

interface LogoMarkProps {
  className?: string;
  /** Color del disco. Sobre fondos oscuros se usa un degradado sutil para que se distinga. */
  disk?: "gradient" | "deep" | "warm";
  /** Texto accesible. Con `title=""` el logo es decorativo (aria-hidden). */
  title?: string;
}

const DISK_FILL = { deep: "#171A3C", warm: "#E0CAB8" } as const;

/** Logo de marca en SVG inline (misma geometría que el archivo vectorial). */
export function LogoMark({ className, disk = "gradient", title = "TAKYOFILMS" }: LogoMarkProps) {
  const id = useId().replace(/:/g, "");
  const { x, y } = LOGO_CENTER;

  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={className}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <defs>
        <radialGradient id={`${id}-g`} cx="50%" cy="45%" r="70%">
          <stop offset="0" stopColor="#3A3B72" />
          <stop offset="1" stopColor="#232451" />
        </radialGradient>
        <OrbitMask id={`${id}-m`} />
      </defs>
      <circle
        cx={x}
        cy={y}
        r={LOGO_DISK_R}
        fill={disk === "gradient" ? `url(#${id}-g)` : DISK_FILL[disk]}
      />
      <path d={LOGO_INNER_PATH} fill="#FFFFFF" fillRule="evenodd" />
      <g mask={`url(#${id}-m)`}>
        <path d={LOGO_ORBIT_PATH} fill="#E0CAB8" fillRule="evenodd" />
      </g>
    </svg>
  );
}

/** Máscara original del logo: oculta la órbita detrás del disco y en la cruz central. */
export function OrbitMask({ id }: { id: string }) {
  const { x, y } = LOGO_CENTER;
  return (
    <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="927" height="925">
      <rect width="927" height="925" fill="#fff" />
      <circle cx={x} cy={y} r={LOGO_MASK_R} fill="#000" />
      <rect x="450.52" y="0" width="52" height="925" fill="#000" />
      <rect x="0" y="446.94" width="927" height="52" fill="#000" />
    </mask>
  );
}
