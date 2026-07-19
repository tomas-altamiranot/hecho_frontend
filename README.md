# hecho — maqueta V2 del sitio público

Maqueta de referencia de alta fidelidad del sitio de **Hecho** (barra de arte y café, Plaza Briza, Cumbayá).
**No es el producto final:** es la especificación viva que Tomás estudia mientras reconstruye el sistema
desde cero, siguiendo el Plan Maestro de Desarrollo. Reglas de uso: *leerla sí, copiarla no; robarle ideas,
no líneas; usarla como examen al final de cada fase.*

## Levantar en una máquina nueva (~5 min)

Requisitos: Node.js 20+ (probado con 24).

```bash
npm install       # dependencias (React 19, Vite 7, Tailwind 4, Framer Motion 12)
npm run dev       # abre http://localhost:5173
```

Otros comandos:

```bash
npm run build     # build de producción → dist/ (listo para Vercel)
npm run preview   # sirve el build localmente
npm run fotos     # regenera los WebP de src/assets/fotos desde fotos-src/
npm run fotos:consolidar -- --entrada fotos-crudas --dry
                  # consolida fotos crudas → public/assets/images (WebP 1:1/16:9,
                  # <200 KB, sin EXIF, renombrado secuencial; ver scripts/consolidar-fotos.mjs)
```

No hay variables de entorno obligatorias: los datos son archivos estáticos. `.env.example`
documenta `VITE_API_URL` para cuando exista el backend real.

## Mapa del proyecto

```
public/fonts/          woff2 de marca (Halenoir Compact, Epunda Sans Bold) — licencia propia
public/menu.pdf        menú real enlazado desde la sección Barra & Café
src/index.css          TODO el sistema de diseño: @font-face + tokens @theme + clases firma
src/data/              contenido separado del código: eventos, fotos curadas, ilustraciones
src/services/api.js    única puerta a los datos (hoy estáticos, mañana fetch real)
src/components/        piezas reutilizables (Logo, Sticker, Button, Foto, Reveal…)
src/sections/          las secciones de la landing, una por archivo
src/pages/             rutas: / (Home), /reservas (Tally página completa)
db/                    modelo PostgreSQL: schema.sql + seed.sql + verificar.mjs (PGlite)
scripts/               pipeline de imágenes (sharp)
docs/                  design system, arquitectura, contrato de API, base de datos, decisiones
```

Rutas: `/` landing · `/reservas` formulario Tally embebido a página completa.

> El Taza-Tracker (rastreo de piezas con QR) salió del MVP el 18 jul 2026; su diseño
> completo quedó preservado en [docs/futuro-taza-tracker.md](docs/futuro-taza-tracker.md).

Base de datos: `node db/verificar.mjs` ejecuta el esquema PostgreSQL completo en un
Postgres embebido (PGlite) y prueba las consultas y reglas del negocio.

## Qué es real y qué es simulado

| Funciona de verdad | Simulado (mock) |
|---|---|
| Formulario de reservas (Tally en popup, el formulario vivo) | — |
| Menú PDF, fotos reales, fuentes y logo de marca | — |
| — | La agenda lee `data/eventos.js` (en Fase 3: `GET /api/eventos`) |
| — | El backend completo (ver `docs/api-contract.md`) |

## Documentación

- [docs/design-system.md](docs/design-system.md) — tokens, tipografía, reglas del logo y stickers
- [docs/arquitectura-componentes.md](docs/arquitectura-componentes.md) — qué hace cada componente y por qué existe
- [docs/api-contract.md](docs/api-contract.md) — el API que la maqueta simula (para la Fase 3)
- [docs/base-de-datos.md](docs/base-de-datos.md) — auditoría de Notion, modelo ER, modelo relacional
- [docs/decisiones.md](docs/decisiones.md) — mini-ADRs de cada decisión no obvia
