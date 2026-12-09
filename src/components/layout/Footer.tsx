import Link from "next/link";

import { BrandWordmark } from "@/components/brand/BrandWordmark";
import { getSiteSettings } from "@/lib/content";

import { NAV_LINKS } from "./nav";

export async function Footer() {
  const siteSettings = await getSiteSettings();
  const social = [
    { label: "Instagram", href: siteSettings.instagramUrl },
    { label: "TikTok", href: siteSettings.tiktokUrl },
    { label: "WhatsApp", href: siteSettings.whatsappUrl },
    { label: "Correo", href: `mailto:${siteSettings.contactEmail}` },
  ];

  return (
    <footer className="border-t border-white/10 bg-bg-deep px-6 py-12 text-text-light">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <BrandWordmark className="text-[clamp(2rem,5vw,3rem)] text-text-light" />
          <p className="mt-4 text-sm text-text-muted">{siteSettings.heroSubtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:gap-16">
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="font-secondary text-[11px] tracking-[0.15em] text-text-muted uppercase hover:text-accent-warm"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="font-secondary text-[11px] tracking-[0.15em] text-text-muted uppercase hover:text-accent-warm"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl font-secondary text-[10px] tracking-[0.2em] text-text-muted/70 uppercase">
        © TAKYOFILMS · Colectivo audiovisual
      </p>
    </footer>
  );
}
