# Base de datos — auditoría, modelo ER y modelo relacional

Este documento sigue el camino profesional completo: **auditar lo que existe → modelar
entidades y relaciones (ER) → traducir a modelo relacional → implementar en SQL**.
La implementación vive en [`db/schema.sql`](../db/schema.sql) y se puede ejecutar y
verificar sin instalar nada: `node db/verificar.mjs` (usa PGlite, un Postgres real embebido).

---

## 1. Auditoría de la base actual (Notion · "Reservas V1")

Leída en vivo vía el conector de Notion el 7 jul 2026 (esquema + filas reales).
Es una sola tabla con 21 columnas. Lo que encontré:

| # | Hallazgo | Evidencia | Por qué importa |
|---|---|---|---|
| 1 | **No existe la entidad Cliente** — nombre, apellido, teléfono y email se repiten en cada reserva | "Elena Torres" existe 2 veces con el mismo teléfono pero nombres distintos ("Elena" / "Elena Alexandra") | Imposible ver el historial de un cliente, imposible fidelizar, y cada duplicado es un dato que puede contradecirse. Es exactamente el problema que la normalización resuelve |
| 2 | **Tipos inconsistentes para el mismo concepto** | `Hora de inicio` es texto (`"10:30"`) y `Hora de finalización` es número (`12`) | No se puede calcular duración ni validar rangos; los datos "parecen" horas pero no lo son |
| 3 | **Fila fantasma** | Id 4: todo vacío salvo el estado | Sin campos obligatorios, la base acepta basura silenciosamente |
| 4 | **Campos casi siempre vacíos** | `Número de personas` y `Precio estimado` nulos en la mayoría de filas | El mapeo Tally→Notion no está completo; el dato se pide en el formulario pero se pierde en el camino |
| 5 | **Selects desincronizados con el formulario Tally** | `Ocasión` no tiene "Cita" ni "Reunión" ni "Otro"; `Combo` no tiene "Elegir con la asesora" ni "No gracias"; `Material` no tiene "Sesión de cerámica" | Cuando el formulario y la base no hablan el mismo idioma, alguien traduce a mano — y ahí nacen los errores |
| 6 | **Sin regla para las ramas del formulario** | Material y Tipo de taller son columnas independientes; nada impide llenar ambas o ninguna | La lógica "sesión libre lleva material, guiada lleva taller" vive solo en la buena voluntad de quien digita |
| 7 | Nombre de columna sucio | `"Precio final "` (con espacio al final) | Detalle pequeño que rompe queries y integraciones de formas difíciles de depurar |
| 8 | ✅ **Lo que está bien** | El `Estado` (Pendiente → Esperando pago → Confirmado → Cancelado/Completado) | Es un ciclo de vida operativo real, pensado por quien opera. Se conserva tal cual en el modelo SQL |

> Veredicto: Notion fue la herramienta correcta para *descubrir* qué datos necesita el
> negocio (por eso el Estado está tan bien pensado). Pero ya cumplió su papel de borrador:
> el modelo de verdad necesita entidades, tipos y reglas.

---

## 2. Modelo Entidad–Relación (conceptual)

Primero se piensa en **cosas del mundo real** y cómo se relacionan — sin pensar en tablas.

Las entidades de Hecho: **Cliente** (quien visita y crea), **Reserva** (una visita
agendada), **Evento** (un taller de la agenda pública), **Pieza** (una obra física en
proceso de quema) y **EstadoDePieza** (cada transición del horno, con fecha).

```mermaid
erDiagram
    CLIENTE ||--o{ RESERVA : "hace"
    CLIENTE ||--o{ PIEZA : "es autor de"
    EVENTO  |o--o{ RESERVA : "convoca"
    RESERVA |o--o{ PIEZA : "origina"
    PIEZA   ||--|{ ESTADO_DE_PIEZA : "atraviesa"

    CLIENTE { text nombre  text telefono_unico  text email }
    RESERVA { date fecha  time hora_inicio  int num_personas  enum tipo  enum estado }
    EVENTO  { text nombre  timestamptz fecha_hora  numeric precio  int cupo_minimo }
    PIEZA   { text codigo_HCH  text tipo }
    ESTADO_DE_PIEZA { enum estado  timestamptz registrado_en  text registrado_por }
```

Cómo leer las cardinalidades (notación pata de gallo):

- `CLIENTE ||--o{ RESERVA`: un cliente hace **cero o muchas** reservas; toda reserva pertenece a **exactamente un** cliente.
- `EVENTO |o--o{ RESERVA`: una reserva **puede** (o no) estar ligada a un taller de agenda.
- `PIEZA ||--|{ ESTADO_DE_PIEZA`: toda pieza tiene **al menos un** estado (nace "registrada").

Dos decisiones conceptuales importantes:

1. **El estado de la pieza es una entidad, no un atributo.** Guardar solo "estado actual"
   (como hacía la maqueta V1) borra la historia. Guardar cada transición permite el timeline
   público, y de regalo, medir cuánto tarda cada etapa del horno.
2. **Reserva tiene dos "sabores"** (libre/guiada) con atributos que se excluyen mutuamente.
   Es un *subtipo*: se modela con una regla, no con dos tablas (ver §3).

---

## 3. Modelo relacional (lógico)

Ahora las entidades se convierten en **tablas**, las relaciones en **llaves foráneas**,
y las reglas del negocio en **restricciones**.

```
clientes(id PK, nombre, apellido, telefono UNIQUE, email, creado_en)
eventos(id PK, nombre, descripcion, categoria, fecha_hora, precio_por_persona,
        cupo_minimo, cupo_maximo, publicado)
reservas(id PK, cliente_id FK→clientes, evento_id FK→eventos NULL,
         fecha, hora_inicio TIME, hora_fin TIME NULL, num_personas,
         tipo, material NULL, presupuesto NULL, taller NULL, ocasion NULL,
         decoracion, combo, precio_estimado, precio_final, notas,
         estado, tally_event_id UNIQUE, creado_en)
piezas(id PK, codigo UNIQUE, cliente_id FK→clientes, reserva_id FK→reservas NULL,
       tipo, notas, creado_en)
piezas_estados(id PK, pieza_id FK→piezas, estado, registrado_en, registrado_por)
```

Cada hallazgo de la auditoría, resuelto por diseño:

| Hallazgo en Notion | Solución relacional |
|---|---|
| Cliente duplicado | Tabla `clientes` + `telefono UNIQUE`: la segunda "Elena" es un error que la DB rechaza |
| Horas como texto/número | Tipos `date` y `time` reales + `CHECK (hora_fin > hora_inicio)` |
| Fila fantasma | `NOT NULL` en lo esencial: una reserva sin cliente ni fecha no puede existir |
| Selects desincronizados | `ENUM`s con el vocabulario completo del formulario Tally |
| Ramas sin regla | `CHECK rama_de_reserva_valida`: libre⇒material, guiada⇒taller — la DB es la guardiana |
| Webhooks repetidos | `tally_event_id UNIQUE`: si Tally reenvía el evento, no nacen reservas gemelas |
| Estado actual vs. historia | `piezas_estados` (historial) + vista `v_seguimiento` (estado derivado) |

## 4. Implementación y verificación

- [`db/schema.sql`](../db/schema.sql) — DDL completo con comentarios del porqué.
- [`db/seed.sql`](../db/seed.sql) — datos de ejemplo (espejo de los mocks y de Notion).
- [`db/verificar.mjs`](../db/verificar.mjs) — ejecuta todo en un Postgres embebido y
  demuestra: el timeline del tracker, la vista de estado actual, el historial de un
  cliente con JOIN, y **cuatro inserciones inválidas rechazadas** por las restricciones.

Ejecutado el 7 jul 2026: ✓ sin errores, 4/4 reglas de negocio defendidas.

Para producción (Fase 3 del Plan Maestro): crear base en Neon, correr `schema.sql`,
y conectar el backend con Prisma — cuyo esquema se *deriva* de este SQL, no al revés.
