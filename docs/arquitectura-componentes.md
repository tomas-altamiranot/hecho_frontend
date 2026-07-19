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
│   │   └── ReservaCTA    → cierre "Nada está completo…" + tarjetas Reserva/Agenda
│   └── /reservas    ReservasPage → TallyEmbed a página completa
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
| `Marquee` | Cinta continua de frases de marca | — | Motivo de la página de inspiración; decorativa (`aria-hidden`) |
| `Navbar` / `Footer` | Marco de página | — | — |

## Datos y servicios

- `data/eventos.js` — talleres de la agenda. Separado del JSX para que en Fase 3 se
  reemplace por el API sin tocar componentes (y para que editar un taller no requiera
  entender React).
- `data/fotos.js` — manifiesto de fotografía curada: cada foto con srcset y alt.
- `services/api.js` — **la única puerta a los datos.** Los componentes no saben si la
  respuesta viene de un archivo estático o de un servidor; ese aislamiento es lo que
  hace barata la migración al backend real.

> Nota (18 jul 2026): `Tracker`, `RastreaPage` y `data/piezas.mock.js` se retiraron
> junto con el Taza-Tracker (fuera del MVP). Su diseño está preservado en
> [`futuro-taza-tracker.md`](./futuro-taza-tracker.md).

## Estado y rutas

No hay estado global: nada lo necesita todavía. React Router entró cuando apareció
una necesidad real — páginas de tarea (ver ADR-M9, ajustado por ADR-M15) — y las
secciones informativas siguen siendo anclas `/#…` resueltas por el `ScrollManager`.
