# Progreso del proyecto TAKYOFILMS

Registro de avance para coordinar entre **Gemini** (arquitectura, UI/UX, revisión) y **Claude Code** (implementación).
Cada fase se entrega en una rama/commit y se resume aquí. La especificación está en [`SPEC.md`](../SPEC.md).

| Fase | Estado |
| --- | --- |
| 1 — Base del proyecto y CMS editable | ✅ Completada |
| 2 — Home e interacciones principales | ✅ Completada |
| 3 — Vistas internas y formulario | ⏳ Pendiente |
| 4 — Contenido real, revisión y despliegue | ⏳ Pendiente |

## Fase 1 — Completada

**Hecho**
- Next.js 16 (App Router, TypeScript), Tailwind CSS 4, Framer Motion instalado.
- Tokens de color y fuentes en `src/app/globals.css` (utilidades `bg-bg-deep`, `text-accent-warm`, `font-display`, `font-secondary`, `font-body`…).
- Sanity Studio embebido en `/studio`, interfaz en español, con los 5 esquemas en `src/sanity/schemaTypes/`. `siteSettings` es un documento único.
- `src/data/mockData.ts` con los 4 servicios reales y datos de ejemplo (proyectos, integrantes, testimonios de Finca La Piedra, Zentia Psicologia e Izzmorph).
- `src/types/content.ts`: tipos del frontend con imágenes ya resueltas a URL (`ImageRef`), para que el diseño funcione igual con mock data y con GROQ en la Fase 4.

**Decisiones respecto al SPEC**
- Se usa Sanity 7 + Next.js 16 en lugar de Sanity v3: las versiones actuales de Sanity requieren Next 16. La API de esquemas es la misma.
- Campo extra `year` en `project` (el SPEC pide mostrar el año en el detalle del proyecto).
- Fuente display: **Null Free** (Fontfabric) en `public/fonts/` (`.woff2` + `.ttf`), activa en `--font-display`.
  - No incluye `-`, `&`, `@`, `?`, `¿`, `¡` (caen a Michroma) y sus tildes/ñ se ven pequeñas y desplazadas. **Usarla solo en titulares cortos sin tildes** (ej. TAKYOFILMS, HABLEMOS); textos con tildes van en Michroma o Inter.
  - Licencia: versión gratuita de Fontfabric; confirmar que permite uso comercial en web.

**Pendiente de contenido**
- Nombres/roles reales del equipo, enlaces de contacto y testimonios reales.
- Clips cortos (`hoverVideoUrl`) y portadas reales de proyectos.

## Fase 2 — Completada

**Estructura**
- `src/app/(site)/` — grupo de rutas del sitio público con su layout (preloader, navbar, cursor, footer). `/studio` queda fuera y no hereda nada de esto.
- `src/components/brand/` — `LogoMark` (logo SVG inline, misma geometría que `public/logo/Logo_marca_vectorial.svg`).
- `src/components/layout/` — `Preloader`, `Navbar`, `CustomCursor`, `Footer`, `nav.ts` (enlaces compartidos).
- `src/components/home/` — las 6 secciones: `Hero`, `Manifesto`, `Services`, `Portfolio`, `Collaborations`, `ClosingCta`.
- `src/components/ui/` — `ProjectMedia` (portada + clip en hover) y `ScallopShape` (forma festoneada).
- `src/app/icon.png`, `apple-icon.png`, `opengraph-image.png` — generados desde los PNG del logo (≈ 30–60 KB).

**Interacciones**
- Preloader: entrada con escala, giro tipo diafragma del disco y revelado de la órbita beige mediante una máscara animada. Una vez por sesión (`sessionStorage`); un script en `<head>` lo oculta antes del primer pintado en visitas repetidas. Se omite con `prefers-reduced-motion`.
- Navbar cápsula: se oculta al bajar y reaparece al subir; menú desplegable en móvil.
- Cursor: solo con `pointer: fine`. Crece sobre enlaces/botones y muestra texto si el elemento tiene `data-cursor="…"` (ej. «Ver reel», «Explorar»).
- Hero: tarjetas flotantes con parallax por puntero y por scroll; las portadas reproducen `hoverVideoUrl` al pasar el cursor.
- Manifiesto: texto revelado palabra por palabra con el scroll y etiquetas de disciplinas que entran con resorte.
- Servicios: sección fija (sticky) con recorrido horizontal y línea curva que se dibuja con el avance.
- Portafolio: marquee de dos filas en sentidos opuestos (pausa en hover) con filtro por las 4 categorías.
- Colaboraciones: sellos festoneados en tonos de la paleta.
- `MotionConfig reducedMotion="user"` + reglas CSS desactivan animaciones con movimiento reducido.

**Regla tipográfica aplicada**
- `font-display` (Null Free) solo en: TAKYOFILMS, SERVICIOS, PORTAFOLIO, COLABORACIONES, HABLEMOS.
- Textos con tildes o signos: `font-secondary` (Michroma) o `font-body` (Inter).

**Notas para la Fase 3**
- Los enlaces a `/proyectos/[slug]`, `/nosotras` y `/contacto` ya existen en la Home y hoy dan 404 hasta construir esas rutas.
- `next.config.ts` ya permite imágenes de `cdn.sanity.io`.
