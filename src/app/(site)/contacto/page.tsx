import type { Metadata } from "next";

import { LogoMark } from "@/components/brand/LogoMark";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { serviceOptions } from "@/lib/contact";
import { getServices, getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Cuéntanos tu idea: producción de video, edición, fotografía y cobertura audiovisual.",
};

export default async function ContactPage() {
  const [siteSettings, services] = await Promise.all([getSiteSettings(), getServices()]);
  const links = [
    { label: "Correo oficial", value: siteSettings.contactEmail, href: `mailto:${siteSettings.contactEmail}` },
    { label: "WhatsApp", value: "Escríbenos", href: siteSettings.whatsappUrl },
    { label: "Instagram", value: handle(siteSettings.instagramUrl), href: siteSettings.instagramUrl },
    { label: "TikTok / Vimeo", value: handle(siteSettings.tiktokUrl), href: siteSettings.tiktokUrl },
  ].filter((l) => l.href);

  return (
    <section className="relative isolate overflow-hidden bg-bg-deep px-6 pt-32 pb-24 md:pt-40 md:pb-32">
      {/* Marca de agua */}
      <LogoMark
        disk="deep"
        title=""
        className="pointer-events-none absolute -right-32 -bottom-32 -z-10 w-[480px] opacity-[0.06] md:w-[720px]"
      />

      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1.15fr_1fr] md:gap-20">
        {/* Derecha en escritorio, primero en móvil */}
        <div className="md:order-2">
          <Reveal y={16}>
            <p className="font-secondary text-[10px] tracking-[0.4em] text-accent-warm uppercase md:text-xs">Contacto</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 font-display text-[clamp(3rem,10vw,7rem)] leading-[0.9] text-text-light">HABLEMOS</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-sm font-secondary text-base leading-snug text-text-light/80 md:text-lg">
              ¿Tienes una idea, una marca o una historia? Cuéntanos y la hacemos visible.
            </p>
          </Reveal>

          <ul className="mt-12 border-t border-white/10">
            {links.map((l, i) => (
              <li key={l.label}>
                <Reveal delay={0.18 + i * 0.06} y={12}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 border-b border-white/10 py-5"
                  >
                    <span className="font-secondary text-[10px] tracking-[0.2em] text-text-muted uppercase">{l.label}</span>
                    <span className="flex items-center gap-3 font-body text-sm text-text-light transition-colors group-hover:text-accent-warm md:text-base">
                      {l.value}
                      <span aria-hidden className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                        ↗
                      </span>
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:order-1">
          <ContactForm serviceOptions={serviceOptions(services)} />
        </div>
      </div>
    </section>
  );
}

/** «https://instagram.com/takyofilms» → «@takyofilms» */
function handle(url: string) {
  try {
    const last = new URL(url).pathname.split("/").filter(Boolean).pop();
    return last ? (last.startsWith("@") ? last : `@${last}`) : url;
  } catch {
    return url;
  }
}
