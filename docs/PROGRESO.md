# Progreso del proyecto TAKYOFILMS

Registro de avance para coordinar entre **Gemini** (arquitectura, UI/UX, revisión) y **Claude Code** (implementación).
Cada fase se entrega en una rama/commit y se resume aquí. La especificación está en [`SPEC.md`](../SPEC.md).

| Fase | Estado |
| --- | --- |
| 1 — Base del proyecto y CMS editable | ✅ Completada |
| 2 — Home e interacciones principales | ⏳ Pendiente |
| 3 — Vistas internas y formulario | ⏳ Pendiente |
| 4 — Contenido real, revisión y despliegue | ⏳ Pendiente |

## Fase 1 — Completada

**Hecho**
- Next.js 16 (App Router, TypeScript), Tailwind CSS 4, Framer Motion instalado.
- Tokens de color y fuentes en `src/app/globals.css` (utilidades `bg-bg-deep`, `text-accent-warm`, `font-display`, `font-secondary`, `font-body`…).
- Sanity Studio embebido en `/studio`, interfaz en español, con los 5 esquemas en `src/sanity/schemaTypes/`. `siteSettings` es un documento único.
- `src/data/mockData.ts` con los 4 servicios reales y datos de ejemplo (proyectos, integrantes, testimonios de Finca La Piedra, Zentia Psicologia e Izzmorph).
- `src/types/content.ts`: tipos del frontend con imágenes ya resueltas a URL (`ImageRef`), para que el diseño funcione igual con mock data y con GROQ en la Fase 4.
- `src/app/page.tsx` es una página temporal de muestra de tokens; se reemplaza en la Fase 2.

**Decisiones respecto al SPEC**
- Se usa Sanity 7 + Next.js 16 en lugar de Sanity v3: las versiones actuales de Sanity requieren Next 16. La API de esquemas es la misma.
- Campo extra `year` en `project` (el SPEC pide mostrar el año en el detalle del proyecto).
- Fuente display: **Null Free** (Fontfabric) en `public/fonts/` (`.woff2` + `.ttf`), activa en `--font-display`.
  - No incluye `-`, `&`, `@`, `?`, `¿`, `¡` (caen a Michroma) y sus tildes/ñ se ven pequeñas y desplazadas. **Usarla solo en titulares cortos sin tildes** (ej. TAKYOFILMS, HABLEMOS); textos con tildes van en Michroma o Inter.
  - Licencia: versión gratuita de Fontfabric; confirmar que permite uso comercial en web.

**Pendiente de contenido (no bloquea la Fase 2)**
- `Logo_marca_vectorial.svg` y variantes PNG (necesarios para el preloader de la Fase 2).
- Nombres/roles reales del equipo, enlaces de contacto y testimonios reales.
