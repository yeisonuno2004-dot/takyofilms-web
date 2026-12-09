"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { AtmosphereBg } from "@/components/brand/AtmosphereBg";
import { LogoMark } from "@/components/brand/LogoMark";
import { CONTACT_HREF } from "@/components/layout/nav";

/** Cierre con CTA monumental hacia /contacto. */
export function ClosingCta() {
  return (
    <section id="hablemos" className="relative isolate overflow-hidden bg-bg-deep px-6 pt-16 pb-28 md:pt-24 md:pb-40">
      <AtmosphereBg opacity={0.22} />
      <LogoMark
        disk="deep"
        className="pointer-events-none absolute -right-24 -bottom-24 w-[420px] opacity-[0.07] md:w-[620px]"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
        <motion.p
          className="font-secondary text-[10px] tracking-[0.4em] text-accent-warm uppercase md:text-xs"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Tu historia, nuestra cámara
        </motion.p>
        <motion.h2
          className="mt-6 max-w-3xl font-secondary text-[clamp(1.4rem,3.6vw,2.6rem)] leading-tight text-text-light"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          ¿Tienes una idea? Hagamos que se vea increíble.
        </motion.h2>

        <motion.div
          className="mt-14 w-full md:mt-20"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.2 }}
        >
          <Link
            href={CONTACT_HREF}
            data-cursor="Escríbenos"
            className="group relative flex w-full items-center justify-center gap-4 overflow-hidden rounded-full bg-accent-warm px-8 py-8 text-bg-deep transition-transform duration-500 hover:scale-[1.02] md:gap-8 md:py-14"
          >
            <span className="absolute inset-0 translate-y-full rounded-full bg-text-light transition-transform duration-500 ease-out group-hover:translate-y-0" />
            <span className="relative translate-y-[0.06em] font-display text-[clamp(2.6rem,12vw,10rem)] leading-none">HABLEMOS</span>
            <svg
              viewBox="0 0 24 24"
              className="relative size-[clamp(2rem,6vw,5rem)] transition-transform duration-500 group-hover:translate-x-2 group-hover:-rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden
            >
              <path d="M4 12h16M14 6l6 6-6 6" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
