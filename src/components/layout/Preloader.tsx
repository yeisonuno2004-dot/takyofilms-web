"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId } from "react";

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
 * 1. El logo entra con escala suave.
 * 2. El disco gira como un diafragma de cámara.
 * 3. La órbita beige se revela con una máscara radial que la recorre.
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

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="preloader fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-bg-deep"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: EASE }}
          aria-hidden
        >
          <motion.svg
            viewBox={LOGO_VIEWBOX}
            className="h-auto w-40 md:w-56"
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <defs>
              <radialGradient id={`${id}-g`} cx="50%" cy="45%" r="70%">
                <stop offset="0" stopColor="#3A3B72" />
                <stop offset="1" stopColor="#232451" />
              </radialGradient>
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
                  transition={{ delay: 0.9, duration: 1.1, ease: EASE }}
                  onAnimationComplete={() => window.setTimeout(markPreloaded, 350)}
                />
              </mask>
            </defs>

            {/* Disco + estrella: giro tipo diafragma */}
            <motion.g
              style={{ originX: `${x}px`, originY: `${y}px` }}
              initial={{ rotate: -90, scale: 0.6 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 1.4, ease: EASE }}
            >
              <circle cx={x} cy={y} r={LOGO_DISK_R} fill={`url(#${id}-g)`} />
              <path d={LOGO_INNER_PATH} fill="#FFFFFF" fillRule="evenodd" />
            </motion.g>

            {/* Órbita beige revelada */}
            <g mask={`url(#${id}-reveal)`}>
              <g mask={`url(#${id}-m)`}>
                <path d={LOGO_ORBIT_PATH} fill="#E0CAB8" fillRule="evenodd" />
              </g>
            </g>
          </motion.svg>

          <motion.p
            className="font-display text-xl tracking-[0.35em] text-text-light md:text-2xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: EASE }}
          >
            TAKYOFILMS
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
