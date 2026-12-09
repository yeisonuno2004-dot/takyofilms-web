# Progreso del proyecto TAKYOFILMS

Registro de avance para coordinar entre **Gemini** (arquitectura, UI/UX, revisión) y **Claude Code** (implementación).
Cada fase se entrega en una rama/commit y se resume aquí. La especificación está en [`SPEC.md`](../SPEC.md).

| Fase | Estado |
| --- | --- |
| 1 — Base del proyecto y CMS editable | ✅ Completada |
| 2 — Home e interacciones principales | ✅ Completada |
| 3 — Vistas internas y formulario | ✅ Completada |
| 4A — Conexión a Sanity y ajustes de marca | ✅ Completada |
| 4B — Contenido real, revisión y despliegue | ⏳ Pendiente |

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

- `next.config.ts` permite imágenes de `cdn.sanity.io`.

## Fase 3 — Completada

**Ajuste de Fase 2**
- `Services.tsx`: además del `ResizeObserver`, escucha `resize` de la ventana para recalcular el recorrido al redimensionar o rotar la pantalla.

**Detalle de proyecto — `/proyectos/[slug]`**
- Encabezado con categoría, año, título, sinopsis (máx. 2 líneas) y etiquetas de `roles`.
- `VideoPlayer` (`src/components/project/`): usa `src/lib/video.ts` para reconocer YouTube (watch, youtu.be, shorts, embed, `t=`), Vimeo (incluye enlaces privados con hash) y archivos `.mp4`/`.webm`/`.mov`.
  - YouTube y Vimeo muestran la portada y cargan el reproductor solo al pulsar «Reproducir»: la página carga más rápido y no hay cookies de terceros hasta ese momento (`youtube-nocookie.com`, `dnt=1` en Vimeo).
  - Sin video: portada con la etiqueta «Video próximamente».
- `BentoGallery`: grilla asimétrica que repite un patrón de tamaños cada 6 imágenes.
- Navegación inferior al siguiente proyecto (vuelve al primero al llegar al final).
- Todos los slugs se prerenderizan (`generateStaticParams`). El contenido que depende del slug va dentro de `<Suspense>` para que todos los enlaces compartan el mismo shell precargado (requisito de Partial Prefetching en Next 16).
- Los títulos de proyecto vienen del CMS y pueden llevar tildes: van en Michroma, no en Null Free.

**Sobre Nosotras — `/nosotras`** (`src/components/about/`)
- `AboutHero`: mosaico tenue de portadas en movimiento lento + titular NOSOTRAS.
- `StorySplit`: bloque 50/50 con `aboutStory` (párrafos separados por línea en blanco) y collage de `btsPhotos`.
- `TeamGrid`: fichas con foto (de gris a color en hover), nombre y rol.
- `ValuesList`: lista 01/02/03 con barrido de color en hover.
- Cierra con el mismo CTA HABLEMOS del inicio.

**Contacto — `/contacto`**
- Marca de agua de `LogoMark`, titular y enlaces de `siteSettings` (correo, WhatsApp, Instagram, TikTok/Vimeo). En móvil la info va primero y el formulario después.
- `ContactForm` (`src/components/contact/`): entrada escalonada, validación en el cliente, errores por campo, estados de envío / éxito / error y campo trampa anti-spam.
- `src/lib/contact.ts`: validación compartida por el formulario y el servidor.
- `POST /api/contact`:
  - Con `RESEND_API_KEY`: envía el correo con la API de Resend (`reply_to` = email del cliente).
  - Sin clave en desarrollo: responde «envío simulado» y registra el mensaje en la terminal.
  - Sin clave en producción: responde 503 con el correo oficial, para que nadie crea que su mensaje llegó.
  - Variables en `.env.local.example`: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.

**Otros**
- Página 404 con la marca («CORTE») para URLs inexistentes y proyectos que no existen.
- Regla tipográfica: Null Free solo en NOSOTRAS, EQUIPO, VALORES, HABLEMOS y CORTE (cortos y sin tildes).

**Notas para la Fase 4**
- Con Cache Components, un slug inexistente muestra la página 404 (con `noindex`) pero responde HTTP 200, porque la respuesta empieza a enviarse antes de saber que no existe.
- Para enviar correos reales: crear cuenta en Resend, verificar el dominio y configurar `RESEND_API_KEY` y `CONTACT_FROM_EMAIL` en Vercel. Sin dominio verificado, Resend solo entrega al correo dueño de la cuenta.
- El formulario no tiene límite de envíos por IP; si llega spam, agregar rate limiting o un captcha.

## Fase 4A — Completada (conexión a Sanity y ajustes de marca)

**Ramas:** los PR #1 (Fase 2) y #2 (Fase 3) se unieron a `main`; esta fase vive en `fase-4-cms-y-marca`.

**Recursos de marca** (`public/recursos/`)
- `inicio-bg.png` (nebulosa), `estrella.png` y `orbita-destello.png` (destellos con transparencia, aún sin usar).

**`BrandWordmark`** (`src/components/brand/BrandWordmark.tsx`)
- TAKY + logo (en lugar de la «O») + FILMS en Null Free, con `aria-label="TAKYOFILMS"`.
- El logo usa la variante oficial sobre fondo azul: disco #171A3C, anillo, estrella y cruz blancos y órbita beige.
- Tamaño y alineación en `.wordmark-mark` (`globals.css`), calculados con las métricas de Null Free: el anillo mide lo mismo que la «O» (0.739em) y se apoya en la línea base. Se escala con `font-size`.
- Usado en el Hero (cuando `heroTitle` es «TAKYOFILMS»; si el equipo escribe otro título, se muestra como texto), el Preloader y el Footer.

**Fondo atmosférico** (`src/components/brand/AtmosphereBg.tsx`)
- `inicio-bg.png` optimizada por `next/image` (con desenfoque mientras carga), a baja opacidad y con viñeta y degradados que se funden a #171A3C.
- En el Hero (40 % con parallax lento), el Preloader (45 %) y el cierre `ClosingCta` (22 %).

**Preloader**
- Ahora anima el logotipo completo: el logo-«O» entra con escala y giro de diafragma, la órbita se revela con máscara, «TAKY» y «FILMS» salen desde detrás del logo y la nebulosa aparece al fondo.

**Conexión a Sanity**
- `src/sanity/lib/queries.ts`: consultas GROQ de los 5 esquemas. Devuelven la forma de `src/types/content.ts`, con las imágenes como `{ url, alt }` del CDN.
- `src/lib/content.ts`: `getProjects`, `getProject`, `getServices`, `getTeamMembers`, `getCollaborations` y `getSiteSettings`.
  - Si Sanity no está configurado, falla, o un bloque está vacío, usa `mockData.ts` para ese bloque.
  - `siteSettings` se combina campo por campo: lo que quede vacío en el Studio muestra el valor de respaldo.
  - Limpia documentos a medio llenar: un proyecto sin portada usa un marcador, y se ignoran los que no tienen título, slug o una categoría válida.
  - Caché: `"use cache"` + `cacheLife("minutes")` (se refresca cada minuto en segundo plano) + `cacheTag("sanity")`.
- `POST /api/revalidate`: webhook de Sanity firmado con `SANITY_REVALIDATE_SECRET`; invalida la caché al publicar para que los cambios se vean al instante.
- Todas las páginas (`/`, `/proyectos/[slug]`, `/nosotras`, `/contacto`), el Footer y `/api/contact` leen de `src/lib/content.ts`. Solo `content.ts` importa `mockData`.
- Los tipos de servicio del formulario salen de los servicios del CMS + «Otro».
- `metadataBase` en el layout raíz: usa `NEXT_PUBLIC_SITE_URL` o el dominio de producción de Vercel.

**Verificación**
- Consultas GROQ probadas con `groq-js` contra un dataset de ejemplo con documentos incompletos.
- Build con un `projectId` inalcanzable: registra el error y termina con datos de respaldo.
- `/api/revalidate` rechaza peticiones sin firma válida (401).

**Variables de entorno** (ver `.env.local.example`)

| Variable | Dónde | Para qué |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | local + Vercel | Conectar con Sanity |
| `NEXT_PUBLIC_SANITY_DATASET` | local + Vercel | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | local + Vercel | `2025-01-01` |
| `SANITY_REVALIDATE_SECRET` | Vercel | Firma del webhook |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Vercel | Formulario de contacto |
| `NEXT_PUBLIC_SITE_URL` (opcional) | Vercel | Dominio propio para Open Graph |

**Pendiente (Fase 4B)**
- Crear el proyecto en Sanity, cargar el contenido real y desplegar en Vercel.
- Revisión visual con contenido real (contraste, peso de videos y diseño móvil).
