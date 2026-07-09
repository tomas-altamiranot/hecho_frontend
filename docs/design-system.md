# Sistema de diseño — Hecho (v2, jul 2026)

Fuente de verdad: el proyecto de Claude Design de la marca + el brief respondido por la dirección de arte.
Todo vive como tokens en `src/index.css` (`@theme`): **cambiar la marca = cambiar ese archivo.**

## Color

| Token | Hex | Rol |
|---|---|---|
| `paper` | `#fbf8f1` | Fondo de página (papel cálido) |
| `navy-700` | `#002f45` | Tinta principal, fondos inversos, bordes |
| `navy-800/900` | `#002233` / `#001a27` | Footer, texto sobre naranja |
| `navy-500/300/100` | `#1c5069` / `#6b8494` / `#c3ced5` | Texto secundario, texto suave sobre navy |
| `orange-500` | `#f37736` | Acento, CTAs (Naranja Arcilla) |
| `orange-600/400` | `#e2612a` / `#f7955f` | Hover, eyebrows sobre navy |
| `yellow-400` | `#fcf1a8` | Amarillo Crema: logo, luz, texto sobre navy |
| `yellow-100/200/300` | `#fefcee`…`#fdf5c1` | Fondos de tarjeta y secciones suaves |
| `clay-100…700` | `#f4efe8`…`#8f7f6b` | Escala taupe: fondos cálidos, texto atenuado, bordes suaves |
| `success` / `danger` | `#4f7a4a` / `#c14733` | Estados semánticos (no son acento) |

Regla de contraste: texto largo siempre `navy-700` sobre claros o `navy-100`/`yellow-400` sobre navy.
El naranja es acento, nunca color de texto largo.

## Tipografía

| Rol | Fuente | Cómo se carga |
|---|---|---|
| Cuerpo y titulares | Epunda Sans 400/500/600 | Google Fonts (`index.html`) |
| Negritas (700) | Epunda Sans Bold | `public/fonts/epunda-sans-bold.woff2` (archivo licenciado) |
| Etiquetas / eyebrows / stickers | Halenoir Compact Medium | `public/fonts/halenoir-compact-medium.woff2` |

Patrón "eyebrow" (clase `.eyebrow`): Halenoir, 13px, mayúsculas, tracking `0.18em`, naranja.
Encabezados: Epunda bold con `text-wrap: balance`.

## Logo

- Wordmark oficial: `src/assets/wordmark.svg` (la "o" es una taza). **Siempre SVG inline**
  vía el componente `Logo` — hereda color con `currentColor` (navy sobre claro, crema sobre navy).
- Nunca texto plano "HECHO", nunca `<img>`, nunca distorsionado.
- Variantes restantes (crema, apiladas) en `recursos visuales/A.LOGO/` del repositorio madre.

## Motivos firma

- **Sticker de papel rasgado** (`.sticker` + componente `Sticker`): borde irregular con
  `clip-path`, siempre rotado 1.5–2°, tipografía Halenoir. Tonos: `cream`, `orange`, `navy`.
  Uso: badges, estados vacíos, footer. Nunca para párrafos.
- **Blob orgánico** (`.blob`): `border-radius: 40% 60% 62% 38% / 45% 42% 58% 55%`.
  Marcos de foto y formas flotantes del hero.
- **Sombra ink** (`--shadow-ink`, `.btn-ink`): `4px 4px 0 navy` sólida. Botones primarios y
  tarjetas; el hover "hunde" el elemento hacia la sombra.

## Movimiento

- Entradas al scroll: componente `Reveal` (fade + 24px de subida, ease-out, una sola vez).
- Flotación ambiental: solo los blobs del hero (7s, ±14px).
- `prefers-reduced-motion` desactiva todo (en `Reveal` vía Framer y en CSS global).

## Ilustración a mano (el alma del sistema)

Los 46 SVG de la dirección de arte viven renombrados e indexados en
`recursos visuales/C.RECURSOS VISUALES/SVG (new)/LEEME.md`; los 14 usados por el sitio
están en `src/assets/ilustraciones/` y se exponen desde `src/data/ilustraciones.js`.

- **Stickers de frase oficiales** (less perfecto / just hecho / por el Hecho de explorar /
  selebramos lo imperfecto / don't make it perfecto): se usan los SVG reales como `<img>`,
  siempre con una leve rotación (±2–6°). El componente `Sticker` (CSS) queda solo para
  frases dinámicas que no existen como asset.
- **Objetos** (sillas, taza, copas, vasija, ramo): acentos flotantes del hero y de las
  tarjetas. Traen sus colores de marca dentro del SVG — no se tiñen.
- **Patrones circulares** (sillas naranja, eslabones): las "formas flotantes" del hero.
  Nunca formas geométricas genéricas: si hace falta un acento, se toma de esta carpeta.
- Todos decorativos → `aria-hidden`, salvo los stickers de frase (llevan su texto como alt).

## Fotografía

Curada de `portafolio_imagenes_IG/` (ver `src/data/fotos.js`, con alt text real).
Las fotos que traían gráficos del post de IG se recortan **en origen** con
`scripts/recortar-fotos.mjs` (recortes documentados como fracciones); prohibido
esquivar overlays con `object-position`. Cuando exista sesión fotográfica limpia,
se reemplazan los originales y los recortes se eliminan.
