# SPEC.md — Portafolio Web Editable TAKYOFILMS

> Estado actual de cada fase: ver [`docs/PROGRESO.md`](docs/PROGRESO.md).

Documento de especificación técnica, visual y funcional para coordinar el desarrollo entre **Gemini** (arquitectura, UI/UX y revisión) y **Claude Code** (implementación en repositorio).

## 1. Visión general del proyecto

- **Marca:** TAKYOFILMS (colectivo audiovisual joven, creativo y enfocado en contar historias con identidad propia).
- **Frase principal (Hero):** *"Video profesional, hecho a la medida de tu marca."*
- **Objetivo:** Construir un portafolio web cinematográfico, fluido e interactivo (inspirado en el ritmo editorial y microinteracciones de la referencia *Aluna*), completamente **autoadministrable** para que el equipo de TAKYOFILMS pueda agregar, editar y reordenar proyectos de video, fotos, servicios, integrantes y testimonios sin tocar código.

## 2. Stack técnico

| Capa | Tecnología | Motivo |
| :--- | :--- | :--- |
| Framework | Next.js 16 (App Router) + TypeScript | Rendimiento, SEO y rutas dinámicas para casos de estudio. |
| Estilos | Tailwind CSS | Control exacto de tokens de color, espaciado y responsive. |
| Animaciones | Framer Motion (y Lenis/GSAP opcional) | *Preloader*, revelados por scroll, *marquee* y transiciones suaves. |
| CMS Editable | Sanity (v7, compatible con esquemas v3) embebido en `/studio` | Panel amigable en español para que las chicas editen todo sin programar. |
| Video | Vimeo / YouTube + loops cortos `.mp4`/`.webm` | Videos largos sin sobrecargar el servidor; clips ligeros (3–5 s) para *hover*. |
| Despliegue | Vercel | Despliegue automático con plan gratuito y webhooks de actualización. |

## 3. Identidad visual y Design Tokens

### Paleta de colores

| Token CSS | Hex | Uso principal |
| :--- | :--- | :--- |
| `--bg-deep` | `#171A3C` | Fondo principal oscuro (Preloader, Hero, Contacto, Footer). |
| `--bg-surface` | `#232451` | Superficies elevadas, tarjetas oscuras y navbar flotante. |
| `--bg-accent-dark` | `#2B2B55` | Estados *hover*, bordes suaves y bloques secundarios oscuros. |
| `--text-muted` | `#7F82A3` | Textos secundarios, etiquetas de roles, metadatos y divisores. |
| `--accent-warm` | `#E0CAB8` | Acento principal, botones CTA, trazos del logo y secciones de contraste. |
| `--text-light` | `#FFFFFF` | Títulos principales y textos de alto contraste sobre fondos oscuros. |

### Tipografía

- **Fuente principal (`--font-display`):** **Null** (confirmado por el equipo). Archivos en `public/fonts/`; aislada en variable CSS para poder cambiarla en una sola línea.
- **Fuente secundaria (`--font-secondary`):** `Michroma` (Google Fonts) para subtítulos, navegación, etiquetas y acentos técnicos/cinematográficos.
- **Cuerpo de texto (`--font-body`):** Sans-serif limpia y legible (ej. `Inter` o `Plus Jakarta Sans`) para sinopsis y párrafos largos.

### Activos ya disponibles (carpeta Drive `PAGINA TAKYO/LOGO`)

- `Logo_marca_vectorial.svg` → Usar en el *preloader* animado (trazado SVG) y en la barra de navegación.
- `Logo_marca_transparente.png`, `Logo_marca_variante_beige.png`, `Logo_marca_fondo_azul.png` → Usar para *favicon*, *Open Graph* y variantes de contraste.

## 4. Arquitectura de navegación e interacciones (UI/UX)

### Componentes globales

1. **Preloader de marca:** Pantalla inicial en `#171A3C` que dibuja `Logo_marca_vectorial.svg` con trazo en `#E0CAB8` y se desvanece suavemente al cargar.
2. **Navbar flotante (Floating Pill):** Cápsula translúcida centrada en la parte superior (`#232451/80` con `backdrop-blur`), con el logo a la izquierda, enlaces (`Inicio`, `Portafolio`, `Servicios`, `Nosotras`), interruptor opcional de contraste y botón CTA destacado en `#E0CAB8` (`Hablemos`).
3. **Cursor personalizado (solo escritorio):** Punto/círculo sutil que sigue al puntero y se expande al pasar sobre tarjetas de video o botones (`Ver reel`, `Explorar`).

### Vistas y secciones

#### A. Inicio (`/`)

1. **Hero cinematográfico:** Fondo `#171A3C` con tarjetas de proyectos flotando en profundidad (*parallax* suave y reproducción en bucle silencioso al hacer *hover*). En el centro: título **TAKYOFILMS** y subtítulo *"Video profesional, hecho a la medida de tu marca."*
2. **Manifiesto editorial:** Cambio de contraste a bloque claro (`#E0CAB8` / `#FFFFFF`) con frase central sobre la esencia del colectivo y etiquetas flotantes (*stickers*) con disciplinas clave (`Dirección`, `Cámara`, `Edición`, `Colorización`) que aparecen al hacer scroll.
3. **Servicios (recorrido horizontal):** 4 tarjetas con ligera inclinación alternada, unidas por una línea curva conectora y desplazamiento horizontal fluido:
   - Producción integral de video (preproducción, rodaje y postproducción).
   - Edición de video y diseño sonoro (contenido vertical para TikTok/Instagram o horizontal para YouTube).
   - Fotografía de producto, eventos o retratos.
   - Cobertura audiovisual para marcas, artistas o espacios turísticos.
4. **Portafolio / Proyectos Destacados:** *Marquee* bidireccional continuo (o grilla interactiva) con filtro por las 4 categorías de la carpeta `VIDEOS`: `Cortometrajes`, `Promocionales`, `Redes Sociales` y `Fotos Publicidad`. Cada tarjeta muestra miniatura/clip corto, título y categoría.
5. **Colaboraciones y Testimonios:** Bloque con formas orgánicas festoneadas (estilo sello/nube) en tonos escalonados de la paleta para mostrar logos y citas de clientes: **Finca La Piedra**, **Zentia Psicologia** e **Izzmorph** (editables desde el CMS).
6. **Cierre y CTA monumental:** Bloque con titular breve y botón píldora gigante **HABLEMOS** que dirige a `/contacto`, seguido de un *footer* minimalista en `#171A3C`.

#### B. Detalle de Proyecto (`/proyectos/[slug]`)

- Reproductor de video principal a pantalla ancha (embed limpio de Vimeo/YouTube o video nativo).
- Encabezado con título, categoría, año y etiquetas de **rol de la productora** (dirección, cámara, edición, colorización).
- Sinopsis breve de 2 líneas.
- Galería asimétrica (*bento grid*) con fotogramas en alta calidad (*stills*) y detrás de cámaras.
- Navegación inferior al siguiente proyecto.

#### C. Sobre Nosotras (`/nosotras`)

- Hero con mosaico/collage de proyectos y titular editorial.
- Bloque dividido (50/50) con la historia del colectivo audiovisual y fotos del equipo en acción (*behind the scenes*, provenientes de la carpeta `FOTO`).
- Fichas de cada integrante (foto, nombre y rol principal).
- Lista numerada y minimalista de valores de marca (`01`, `02`, `03`).

#### D. Contacto (`/contacto`)

- Fondo `#171A3C` con marca de agua sutil del logotipo en la esquina inferior derecha.
- Layout en 2 columnas:
  - **Izquierda:** Formulario limpio con entradas animadas escalonadamente (`Tu nombre`, `Email`, `Marca o proyecto`, `Tipo de servicio`, `Cuéntanos tu idea`) y botón de envío en `#E0CAB8`.
  - **Derecha:** Titular directo y enlaces editables (`[Correo oficial]`, `[WhatsApp]`, `[Instagram]`, `[TikTok / Vimeo]`).

## 5. Esquema de datos editable (Sanity CMS en `/studio`)

Todo el contenido debe gestionarse mediante estos 5 esquemas en Sanity para que las chicas actualicen la web sin modificar código:

| Esquema | Campos principales |
| :--- | :--- |
| `project` | `title`, `slug`, `category` (`cortometrajes`, `promocionales`, `redes-sociales`, `fotos-publicidad`), `roles` (lista: Dirección, Cámara, Edición, Colorización), `synopsis` (máx. 2 líneas), `featured` (booleano), `coverImage`, `hoverVideoUrl` (clip corto opcional), `videoUrl` (Vimeo/YouTube), `gallery` (array de imágenes), `order` (número). |
| `service` | `title`, `description`, `tag`, `order`. |
| `teamMember` | `name`, `role`, `bio` (opcional), `photo`, `order`. |
| `collaboration` | `clientName`, `logo`, `testimonial`, `authorRole` (opcional), `order`. |
| `siteSettings` | `heroTitle`, `heroSubtitle`, `manifestoText`, `aboutStory`, `btsPhotos` (array), `values` (array de título/descripción), `contactEmail`, `whatsappUrl`, `instagramUrl`, `tiktokUrl`. |

## 6. Plan de ejecución por fases (Claude Code + Gemini)

Trabajar **una fase a la vez**. Al finalizar cada fase, revisar visualmente en navegador (escritorio y móvil) antes de pasar a la siguiente.

### Fase 1 — Base del proyecto y CMS editable
- Inicializar Next.js (App Router, TypeScript, Tailwind CSS) + Framer Motion.
- Configurar variables de color y tipografía (`Michroma` + variable `--font-display`).
- Instalar y configurar Sanity v3 embebido en `/studio` con los 5 esquemas de la sección 5.
- Crear un archivo `src/data/mockData.ts` de respaldo con los 4 servicios reales y proyectos de ejemplo para visualizar todo el diseño mientras las chicas cargan sus videos reales.

### Fase 2 — Home e interacciones principales
- Implementar *Preloader* con `Logo_marca_vectorial.svg`, Navbar flotante y cursor personalizado.
- Construir las 6 secciones de `/` con las animaciones de scroll, tarjetas horizontales de servicios, *marquee* filtrable de proyectos y formas orgánicas de colaboraciones.

### Fase 3 — Vistas internas y formulario
- Construir `/proyectos/[slug]` con reproductor adaptable (Vimeo/YouTube), roles, sinopsis y *bento grid* de fotogramas.
- Construir `/nosotras` y `/contacto` (con envío funcional por Resend, Formspree o correo directo).

### Fase 4 — Carga de contenido real, revisión UI/UX y despliegue
- Reemplazar *mock data* por consultas reales a Sanity (`GROQ`) con revalidación rápida.
- Revisión visual de capturas en Gemini (contraste, velocidad de carga de videos y diseño móvil).
- Despliegue en Vercel y entrega de accesos `/studio` al equipo de TAKYOFILMS.

## 7. Prompt listo para arrancar la Fase 1 en Claude Code

> Lee `SPEC.md` en la raíz del proyecto. Ejecuta únicamente la **Fase 1**: inicializa el proyecto en Next.js (App Router, TypeScript, Tailwind CSS y Framer Motion), configura los tokens de color y fuentes definidos en la sección 3, integra Sanity v3 en `/studio` con los 5 esquemas de la sección 5 y crea `src/data/mockData.ts` con los 4 servicios reales de TAKYOFILMS y datos de ejemplo para proyectos, integrantes y colaboraciones (Finca La Piedra, Zentia Psicologia, Izzmorph). No construyas todavía las animaciones de la Fase 2; al terminar, indícame qué variables de entorno de Sanity debo configurar y cómo correr el servidor local.
