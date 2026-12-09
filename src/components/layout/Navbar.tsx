"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

import { LogoMark } from "@/components/brand/LogoMark";

import { CONTACT_HREF, NAV_LINKS } from "./nav";

/** Navbar flotante tipo cápsula. Se oculta al bajar y reaparece al subir. */
export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160);
  });

  const visible = !hidden || open;

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      initial={false}
      animate={{ y: visible ? 0 : -110 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        aria-label="Principal"
        className="relative flex w-full max-w-4xl items-center justify-between gap-4 rounded-full border border-white/10 bg-bg-surface/80 py-2 pr-2 pl-3 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-md"
      >
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <LogoMark className="size-9" />
          <span className="hidden font-display text-sm tracking-[0.2em] text-text-light sm:inline">TAKYOFILMS</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-full px-4 py-2 font-secondary text-[11px] tracking-[0.15em] text-text-light/80 uppercase transition-colors hover:bg-bg-accent-dark hover:text-text-light"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href={CONTACT_HREF}
            className="rounded-full bg-accent-warm px-5 py-2.5 font-secondary text-[11px] tracking-[0.15em] text-bg-deep uppercase transition-transform hover:scale-[1.04]"
          >
            Hablemos
          </Link>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full bg-bg-accent-dark md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-text-light transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-text-light transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.ul
              id="mobile-menu"
              className="absolute inset-x-0 top-[calc(100%+0.5rem)] space-y-1 rounded-3xl border border-white/10 bg-bg-surface p-3 shadow-2xl shadow-black/40 md:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 font-secondary text-xs tracking-[0.15em] text-text-light uppercase hover:bg-bg-accent-dark"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
