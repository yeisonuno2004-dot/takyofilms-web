# TAKYOFILMS — Portafolio web

Next.js 16 (App Router, TypeScript) · Tailwind CSS 4 · Framer Motion · Sanity Studio embebido en `/studio`.
La especificación completa está en [`SPEC.md`](./SPEC.md) y el avance por fases en [`docs/PROGRESO.md`](./docs/PROGRESO.md).

## Arrancar en local

```bash
npm install
cp .env.local.example .env.local   # y completa NEXT_PUBLIC_SANITY_PROJECT_ID
npm run dev
```

- Sitio: http://localhost:3000
- Studio (CMS): http://localhost:3000/studio

Sin `.env.local` la web funciona igual con `src/data/mockData.ts`; el Studio mostrará un aviso.

## Variables de entorno

| Variable | Valor |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | ID del proyecto en sanity.io/manage |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2025-01-01` |

En sanity.io/manage → **API → CORS origins** agrega `http://localhost:3000` (y luego el dominio de Vercel) con *Allow credentials* activado.

## Estructura

```
sanity.config.ts            Configuración del Studio (español, singleton de ajustes)
src/app/studio/[[...tool]]  Ruta del Studio embebido
src/sanity/schemaTypes/     Esquemas: project, service, teamMember, collaboration, siteSettings
src/sanity/structure.ts     Menú lateral del Studio
src/sanity/lib/             Cliente y helper de imágenes
src/data/mockData.ts        Datos de respaldo
src/types/content.ts        Tipos usados por el frontend
src/app/globals.css         Design tokens (colores y fuentes)
```

## Tipografía display

La fuente principal es **Null**. Para activarla: coloca los archivos en `public/fonts/`, descomenta el `@font-face` en `src/app/globals.css` y ajusta `--font-display`. Mientras tanto usa Michroma.
