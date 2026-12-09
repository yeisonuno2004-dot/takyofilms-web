"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId } from "react";

import { AtmosphereBg } from "@/components/brand/AtmosphereBg";
import { BrandWordmark } from "@/components/brand/BrandWordmark";
import { OrbitMask } from "@/components/brand/LogoMark";
import {
  LOGO_CENTER,
  LOGO_DISK_R,
  LOGO_INNER_PATH,
  LOGO_ORBIT_PATH,
  LOGO_VIEWBOX,
} from "@/components/brand/logoPaths";
import { markPreloaded, usePreloaderDone } from "@/lib/preloader";

const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Pantalla inicial de marca. Se muestra una vez por sesión.
 * 1. El logo (que hace de «O») entra con escala y gira como un diafragma.
 * 2. La órbita beige se revela con una máscara que la recorre.
 * 3. «TAKY» y «FILMS» salen desde detrás del logo.
 * 4. La pantalla sube y deja ver la página.
 */
export function Preloader() {
  const done = usePreloaderDone();
  const id = useId().replace(/:/g, "");
  const { x, y } = LOGO_CENTER;

  // Bloquea el scroll mientras el preloader está visible.
  useEffect(() => {
    if (done) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = "";
    };
  }, [done]);

  const mark = (
    <motion.svg
      viewBox={LOGO_VIEWBOX}
      className="wordmark-mark relative z-10"
      aria-hidden
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <defs>
        <OrbitMask id={`${id}-m`} />
        {/* Máscara de revelado: un trazo grueso que recorre el círculo. */}
        <mask id={`${id}-reveal`} maskUnits="userSpaceOnUse" x="0" y="0" width="927" height="925">
          <motion.circle
            cx={x}
            cy={y}
            r={360}
            fill="none"
            stroke="#fff"
            strokeWidth={260}
            transform={`rotate(-140 ${x} ${y})`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.8, duration: 1, ease: EASE }}
          />
        </mask>
      </defs>

      {/* Disco + estrella: giro tipo diafragma */}
      <motion.g
        style={{ originX: `${x}px`, originY: `${y}px` }}
        initial={{ rotate: -90 }}
        animate={{ rotate: 0 }}
        transition={{ duration: 1.3, ease: EASE }}
      >
        <circle cx={x} cy={y} r={LOGO_DISK_R} fill="#171A3C" />
        <path d={LOGO_INNER_PATH} fill="#FFFFFF" fillRule="evenodd" />
      </motion.g>

      {/* Órbita beige revelada */}
      <g mask={`url(#${id}-reveal)`}>
        <g mask={`url(#${id}-m)`}>
          <path d={LOGO_ORBIT_PATH} fill="#E0CAB8" fillRule="evenodd" />
        </g>
      </g>
    </motion.svg>
  );

  // Las letras salen desde detrás del logo (el logo está por encima con z-10).
  const side = (text: string, from: "left" | "right", last?: boolean) => (
    <motion.span
      className="inline-block"
      initial={{ x: from === "right" ? "60%" : "-60%", opacity: 0 }}
      animate={{ x: "0%", opacity: 1 }}
      transition={{ delay: 1.15, duration: 0.9, ease: EASE }}
      onAnimationComplete={last ? () => window.setTimeout(markPreloaded, 450) : undefined}
    >
      {text}
    </motion.span>
  );

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="preloader fixed inset-0 z-[100] isolate flex items-center justify-center bg-bg-deep"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: EASE }}
          aria-hidden
        >
          <motion.div
            className="absolute inset-0 -z-10"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.4, ease: "easeOut" }}
          >
            <AtmosphereBg opacity={0.45} priority />
          </motion.div>

          <BrandWordmark
            className="text-[clamp(2.4rem,9vw,6.5rem)] text-text-light"
            mark={mark}
            left={side("TAKY", "right")}
            right={side("FILMS", "left", true)}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
