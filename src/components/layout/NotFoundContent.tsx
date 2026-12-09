import Link from "next/link";

import { LogoMark } from "@/components/brand/LogoMark";

export function NotFoundContent() {
  return (
    <section className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-bg-deep px-6 text-center">
      <LogoMark disk="deep" title="" className="pointer-events-none absolute -z-10 w-[560px] opacity-[0.06]" />
      <p className="font-secondary text-[10px] tracking-[0.4em] text-accent-warm uppercase">Error 404</p>
      <h1 className="mt-6 font-display text-[clamp(3rem,12vw,9rem)] leading-none text-text-light">CORTE</h1>
      <p className="mt-6 max-w-sm font-secondary text-base leading-snug text-text-light/80">
        Esta escena no existe o se quedó en la sala de edición.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-accent-warm px-7 py-3.5 font-secondary text-[11px] tracking-[0.18em] text-bg-deep uppercase transition-transform hover:scale-[1.04]"
      >
        Volver al inicio
      </Link>
    </section>
  );
}
