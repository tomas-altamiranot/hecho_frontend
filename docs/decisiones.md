# Decisiones técnicas (mini-ADRs)

Formato: contexto → opciones → decisión → consecuencia. Diez líneas o menos cada una.

## ADR-M1 · Estructura: `sections/` separado de `components/`
Contexto: una landing de 6 secciones + piezas reutilizables.
Opciones: todo en `components/`; o separar secciones (páginas de contenido) de componentes (reutilizables).
**Decisión:** separar. Una sección se lee de arriba a abajo como el sitio; un componente se importa desde cualquier parte.
Consecuencia: al buscar "cómo se ve la agenda" hay UN archivo; al cambiar qué es un botón, también.

## ADR-M2 · Los datos viven fuera del JSX
Contexto: la maqueta V1 (Antigravity) hardcodeaba talleres dentro del componente; Elena no podía cambiar una fecha sin developer.
**Decisión:** `data/eventos.js`, `data/fotos.js`, `data/piezas.mock.js` + `services/api.js` como única puerta.
Consecuencia: la Fase 3 reemplaza archivos de datos por endpoints sin tocar UI. El costo (un import extra) es trivial.

## ADR-M3 · Tally embebido, no formulario propio
Contexto: el formulario ramificado de 12 páginas ya existe, opera y alimenta Notion.
Opciones: reconstruirlo en React (semanas, bugs nuevos) o embeber el oficial.
**Decisión:** popup oficial de Tally (`data-tally-open`), script cargado on-demand una sola vez.
Consecuencia: cero mantenimiento del formulario; el costo es visual (el popup es de Tally, solo el overlay es nuestro).

## ADR-M4 · Fuentes: locales + Google, híbrido documentado
Contexto: los archivos licenciados son Halenoir Medium y Epunda **Bold**; el cuerpo necesita pesos 400/500/600.
**Decisión:** Halenoir y Epunda 700 como woff2 locales (convertidos con fontTools, 4× más livianos que el .otf); Epunda 400/500/600 desde Google Fonts.
Consecuencia: la letra de marca carga siempre; dependencia de un CDN solo para pesos de cuerpo. Alternativa futura: descargar los woff2 de Google y servirlos locales.

## ADR-M5 · Imágenes: pipeline sharp + manifiesto con alt obligatorio
Contexto: los originales de IG pesan hasta 1.8 MB; y muchos traen gráficos del post horneados.
**Decisión:** `scripts/optimize-images.mjs` genera WebP en 480/960/1600; `data/fotos.js` centraliza srcset + alt + encuadre (`pos`) que esquiva los textos horneados.
Consecuencia: 33 archivos, 3.2 MB totales, ninguna foto sin alt. Cuando haya sesión fotográfica limpia, se reemplazan los archivos y se borran los `pos`.

## ADR-M6 · Animación: Framer Motion centralizado en `Reveal`
Contexto: la visión pide "flotación orgánica al scroll"; el riesgo es esparcir animaciones inconsistentes.
**Decisión:** un componente `Reveal` (entrada única estándar) + flotación ambiental solo en los blobs del hero. `useReducedMotion` en ambos.
Consecuencia: todo el sitio respira al mismo ritmo; apagar o ajustar el movimiento es editar un archivo.

## ADR-M7 · Sin router ~~, sin estado global~~ — SUPERADO por ADR-M9
Contexto: React Router y contextos aparecían en la maqueta V1 sin necesidad real.
Decisión original: no incluirlos.
**Superado (7 jul):** Tomás pidió que Reservas y Rastrea fueran páginas propias — un motivo real. Ver ADR-M9. Sigue sin haber estado global: no hace falta.
Lección de este ADR: las decisiones no son eternas; se revierten cuando aparece la necesidad que faltaba, y se deja el rastro.

## ADR-M9 · React Router con /reservas y /rastrea como páginas — AJUSTADO por ADR-M15
Contexto: reservar y rastrear son *tareas* (el usuario llega a hacer algo concreto), no paradas del scroll. Además los QR de las etiquetas necesitan una URL directa por pieza.
Opciones: anclas en la landing (V1 de esta maqueta) vs. rutas propias.
**Decisión:** `BrowserRouter` con `/`, `/reservas`, `/rastrea` y `/rastrea/:codigo` (deep-link para QR). Las secciones informativas siguen siendo anclas (`/#agenda`) resueltas por un `ScrollManager`.
Consecuencia: URLs compartibles y medibles por tarea; +13 KB gzip de router; el deploy necesitará regla de SPA fallback (Vercel la trae por defecto).

## ADR-M10 · Tally como página completa (antes popup)
Contexto: con página propia, el popup dentro de la página era una caja dentro de otra caja.
**Decisión:** embed oficial "página completa" de Tally (`iframe data-tally-src` + script con `dynamicHeight=1`), con red de seguridad: si el script no hidrata el iframe en 2.5 s (pestaña de fondo, bloqueadores), se asigna el `src` directo.
Consecuencia: el formulario se siente parte del sitio; la altura se ajusta sola cuando el script corre, y sin él degrada a scroll interno — funcional en ambos casos.

## ADR-M12 · Ilustraciones reales en vez de formas genéricas
Contexto: el hero usaba círculos de color como acento; Tomás señaló que no englobaban la identidad, y Sol exportó los 46 recursos ilustrados como SVG individuales.
**Decisión:** renombrar e indexar toda la carpeta (`SVG (new)/LEEME.md`), y usar los assets reales: patrones circulares + taza + silla flotando en el hero, ilustraciones por paso en Receta, copas en Barra, y los 5 stickers de frase oficiales como `<img>` (el `Sticker` CSS queda para texto dinámico).
Consecuencia: cada acento visual del sitio es trazo de la dirección de arte. Regla nueva: ningún acento decorativo se inventa en CSS si existe en la carpeta de recursos.

## ADR-M13 · Recortes de fotos horneados en origen, no en CSS
Contexto: varias fotos de IG traen gráficos del post; esquivarlos con `object-position` producía encuadres raros (el reporte de "las imágenes se ven raras").
**Decisión:** `scripts/recortar-fotos.mjs` recorta la zona limpia del original (fracciones documentadas) y regenera los WebP; el manifiesto ya no lleva `pos`.
Consecuencia: el encuadre es idéntico en cualquier aspect-ratio del layout. El recorte vive versionado y reproducible, no escondido en estilos.

## ADR-M14 · Tally sin transparentBackground
Contexto: con `transparentBackground=1`, el tema del formulario (letras claras) caía sobre nuestra tarjeta blanca — texto invisible.
**Decisión:** quitar el parámetro: el iframe trae el fondo de su propio tema, y la tarjeta contenedora pasa a ser solo un marco con `overflow-hidden`.
Consecuencia: el contraste del formulario lo garantiza Tally (donde se diseñó), no nuestra página. Regla: no volver transparente un contenido de tercero cuyo tema no controlas.

## ADR-M11 · Ideas adoptadas de la página de inspiración (Claude Design)
Contexto: el sistema de diseño incluye una página de inspiración con conceptos propios.
**Decisión:** adoptar tres — el marquee de frases de marca ("less perfecto ✳ more hecho"), la sección "Crea arte como una receta" (3 pasos), y el cierre "Nada está completo hasta que está hecho.". Se descartó su agenda con precios variables ($22–$32) porque el negocio hoy usa tarifa única de $30.
Consecuencia: la landing gana ritmo (cinta + pasos) sin perder la estructura de 6 secciones del documento de visión.

## ADR-M15 · El Taza-Tracker sale del MVP (18 jul 2026)
Contexto: el rastreo de piezas exigía disciplina operativa diaria (actualizar estados en el taller) y generación/impresión de QR — sin dominio propio confirmado. Elena y Sol lo descartaron por diseño y fricción logística.
Opciones: mantenerlo como "beta" a medias; borrarlo del todo; o retirarlo preservando el diseño.
**Decisión:** retirarlo del código, el esquema y el contrato, preservando el diseño completo en `docs/futuro-taza-tracker.md` (API, modelo de datos, UX y checklist de reactivación). El MVP prioriza catálogo, agenda y reservas.
Consecuencia: `/rastrea` desaparece (queda `/` y `/reservas`); el schema pierde `piezas`/`piezas_estados`; la tarjeta del cierre ahora invita a la Agenda. Si el rastreo vuelve, no se rediseña: se reactiva.

## ADR-M8 · Logo como SVG inline vía `?raw`
Contexto: el wordmark debe teñirse (navy sobre papel, crema sobre navy); `<img src=svg>` no permite `currentColor`.
**Decisión:** importar el SVG con `?raw` de Vite, reemplazar el fill fijo por `currentColor`, inyectarlo en un `<span role="img">` con aria-label.
Consecuencia: un solo archivo de logo sirve todos los contextos de color; el DOM gana ~5 KB de paths (aceptable).
