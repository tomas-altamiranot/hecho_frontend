# Arquitectura de componentes

Principio rector: **composición antes que configuración** — piezas pequeñas con una sola
responsabilidad, como en el taller: nadie hornea la vajilla entera de una sola pieza.

```
App (BrowserRouter + ScrollManager)
├── Navbar                → Logo + anclas /#… + botón a /reservas
├── Routes
│   ├── /            HomePage
│   │   ├── Hero          → Logo gigante, blobs animados, CTAs a las páginas
│   │   ├── Marquee       → cinta de frases de marca (inspiración Claude Design)
│   │   ├── Esencia       → texto humano + fotos (entrada, fachada)
│   │   ├── Receta        → "Crea arte como una receta", 3 pasos
│   │   ├── Lienzos       → galería masonry (CSS columns) desde fotos.js
│   │   ├── BarraCafe     → combos + botón al menú PDF (fondo navy)
│   │   ├── Agenda        → tarjetas desde data/eventos.js
│   │   └── ReservaCTA    → cierre "Nada está completo…" + enlaces a las páginas
│   ├── /reservas    ReservasPage → TallyEmbed a página completa
│   └── /rastrea[/:codigo] RastreaPage → Tracker (deep-link para QR)
└── Footer                → Logo, contacto, stickers de despedida
```

## Componentes compartidos (`src/components/`)

| Componente | Qué hace | Props | Por qué existe |
|---|---|---|---|
| `Logo` | Wordmark SVG inline teñible | `className`, `title` | Un `<img>` no hereda color; la marca exige teñir el logo según el fondo |
| `Sticker` | Frase en sticker de papel rasgado | `tone` (cream/orange/navy), `children` | El motivo más "hecho a mano" del sistema, centralizado para usarse igual siempre |
| `Button` | Botón/enlace con las 3 variantes de marca | `variant`, `as` (button/a), resto | Un solo lugar define qué es "botón de Hecho" (sombra ink, bordes, hover) |
| `Foto` | `<img>` responsiva con srcset + lazy | `foto` (del manifiesto), `sizes`, `eager` | Nadie debería poder poner una foto sin alt ni srcset por accidente |
| `Reveal` | Entrada al scroll estándar | `delay`, `children` | Movimiento uniforme en todo el sitio + reduced-motion resuelto una sola vez |
| `TallyEmbed` | Formulario de Tally a página completa | — | Embed oficial con altura dinámica + fallback si el script no hidrata; el ID del formulario vive en un solo archivo |
| `Tracker` | Buscador + timeline del Taza-Tracker | `codigoInicial` (deep-link QR) | La pieza central del negocio, independiente de en qué página viva |
| `Marquee` | Cinta continua de frases de marca | — | Motivo de la página de inspiración; decorativa (`aria-hidden`) |
| `Navbar` / `Footer` | Marco de página | — | — |

## Datos y servicios

- `data/eventos.js` — talleres de la agenda. Separado del JSX para que en Fase 3 se
  reemplace por el API sin tocar componentes (y para que editar un taller no requiera
  entender React).
- `data/fotos.js` — manifiesto de fotografía curada: cada foto con srcset y alt.
- `data/piezas.mock.js` — piezas de ejemplo del tracker y la lista canónica de `ESTADOS`.
- `services/api.js` — **la única puerta a los datos.** Los componentes no saben si la
  respuesta viene de un mock o de un servidor; ese aislamiento es lo que hace barata la
  migración al backend real.

## Estado y rutas

Solo hay estado local (`useState` en el tracker: código, pieza, fase de búsqueda).
React Router entró cuando apareció una necesidad real — páginas de tarea y deep-links
para QR (ver ADR-M9) — pero sigue sin haber estado global: nada lo necesita todavía.
