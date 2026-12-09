"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

import { useMediaQuery } from "@/lib/useMediaQuery";

/**
 * Cursor circular solo en escritorio (`pointer: fine`).
 * Se expande sobre enlaces y botones; si el elemento tiene
 * `data-cursor="Ver reel"` muestra ese texto dentro del círculo.
 */
export function CustomCursor() {
  const enabled = useMediaQuery("(pointer: fine)");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });
  const [variant, setVariant] = useState<"default" | "hover" | "label">("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const html = document.documentElement;
    html.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(
        "[data-cursor], a, button, [role='button'], input, textarea, select, label",
      );
      const text = el?.dataset.cursor;
      if (text) {
        setLabel(text);
        setVariant("label");
      } else {
        setVariant(el ? "hover" : "default");
      }
    };
    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    return () => {
      html.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = variant === "label" ? 96 : variant === "hover" ? 48 : 14;

  const filled = variant !== "hover";

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full border"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor: filled ? "rgba(224,202,184,1)" : "rgba(224,202,184,0.08)",
        borderColor: "rgba(224,202,184,0.9)",
      }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      {variant === "label" && (
        <span className="px-2 text-center font-secondary text-[9px] leading-tight tracking-[0.15em] text-bg-deep uppercase">
          {label}
        </span>
      )}
    </motion.div>
  );
}
