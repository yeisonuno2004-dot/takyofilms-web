import type { Metadata } from "next";

import { preloaderBootScript } from "@/lib/preloaderScript";

import "./globals.css";

export const metadata: Metadata = {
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
