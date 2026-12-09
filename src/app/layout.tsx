import type { Metadata } from "next";

import { preloaderBootScript } from "@/lib/preloaderScript";

import "./globals.css";

/** URL pública del sitio (Open Graph). En Vercel se toma del dominio de producción. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TAKYOFILMS — Video profesional, hecho a la medida de tu marca",
    template: "%s · TAKYOFILMS",
  },
  description:
    "Colectivo audiovisual: producción de video, edición, fotografía y cobertura para marcas, artistas y espacios turísticos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderBootScript }} />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
