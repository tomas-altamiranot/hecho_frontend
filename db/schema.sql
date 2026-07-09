-- ============================================================
-- HECHO · Esquema PostgreSQL v1
-- Implementación del modelo relacional documentado en
-- docs/base-de-datos.md. Pensado para Neon (Postgres 16+).
-- Regla de oro: cada hecho vive en UN solo lugar.
-- ============================================================

-- ---------- Tipos enumerados ----------
-- Un ENUM convierte "texto libre que ojalá coincida" en un
-- contrato que la base de datos misma hace cumplir.

CREATE TYPE tipo_reserva AS ENUM ('sesion_libre', 'sesion_guiada');

CREATE TYPE material_pintura AS ENUM (
  'ceramica_quema', 'ceramica_fria', 'madera', 'lienzo', 'ceramica_desde_cero'
);

CREATE TYPE categoria_taller AS ENUM (
  'ceramica', 'pintura', 'velas', 'tejido', 'bordado'
);

CREATE TYPE rango_presupuesto AS ENUM ('10_15', '15_20', '20_30');

CREATE TYPE ocasion_reserva AS ENUM (
  'cumpleanos', 'cita', 'reunion', 'evento_corporativo', 'otro'
);

CREATE TYPE combo_comida AS ENUM (
  'desayuno', 'picaditas_bebida', 'pizza_bebida', 'menu_con_asesora', 'ninguno'
);

-- Ciclo de vida operativo (heredado del status de Notion, que estaba bien pensado)
CREATE TYPE estado_reserva AS ENUM (
  'pendiente_revision', 'esperando_pago', 'confirmada', 'cancelada', 'completada'
);

CREATE TYPE estado_pieza AS ENUM (
  'registrada', 'secando', 'en_horno', 'lista_para_retirar', 'retirada'
);

-- ---------- Entidades ----------

-- El cliente existe UNA vez, sin importar cuántas veces reserve.
-- (En Notion, "Elena Torres" existía duplicada con dos nombres distintos.)
CREATE TABLE clientes (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre      text NOT NULL,
  apellido    text NOT NULL DEFAULT '',
  telefono    text NOT NULL UNIQUE,  -- identidad natural: el WhatsApp del cliente
  email       text,
  creado_en   timestamptz NOT NULL DEFAULT now()
);

-- Talleres de agenda (la sección Agenda del sitio lee de aquí; Elena los edita sin developer)
CREATE TABLE eventos (
  id                 bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre             text NOT NULL,
  descripcion        text NOT NULL DEFAULT '',
  categoria          categoria_taller NOT NULL,
  fecha_hora         timestamptz NOT NULL,
  precio_por_persona numeric(6,2) NOT NULL,
  cupo_minimo        smallint NOT NULL DEFAULT 4,
  cupo_maximo        smallint,
  publicado          boolean NOT NULL DEFAULT false,
  CONSTRAINT cupos_coherentes CHECK (cupo_maximo IS NULL OR cupo_maximo >= cupo_minimo)
);

CREATE TABLE reservas (
  id               bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cliente_id       bigint NOT NULL REFERENCES clientes(id),
  evento_id        bigint REFERENCES eventos(id),  -- solo si reserva un taller de agenda
  fecha            date NOT NULL,
  hora_inicio      time NOT NULL,                  -- en Notion era texto; aquí es TIEMPO de verdad
  hora_fin         time,
  num_personas     smallint NOT NULL CHECK (num_personas >= 1),
  tipo             tipo_reserva NOT NULL,
  material         material_pintura,               -- solo sesión libre
  presupuesto      rango_presupuesto,              -- solo sesión libre
  taller           categoria_taller,               -- solo sesión guiada
  ocasion          ocasion_reserva,
  decoracion       boolean NOT NULL DEFAULT false,
  combo            combo_comida NOT NULL DEFAULT 'ninguno',
  precio_estimado  numeric(7,2),
  precio_final     numeric(7,2),
  notas            text,
  estado           estado_reserva NOT NULL DEFAULT 'pendiente_revision',
  tally_event_id   text UNIQUE,                    -- idempotencia: el mismo webhook nunca crea dos reservas
  creado_en        timestamptz NOT NULL DEFAULT now(),

  -- Las dos ramas del formulario, como regla que la DB hace cumplir:
  -- una sesión libre lleva material (y opcionalmente presupuesto), nunca taller;
  -- una sesión guiada lleva taller, nunca material.
  CONSTRAINT rama_de_reserva_valida CHECK (
    (tipo = 'sesion_libre'  AND material IS NOT NULL AND taller IS NULL) OR
    (tipo = 'sesion_guiada' AND taller  IS NOT NULL AND material IS NULL AND presupuesto IS NULL)
  ),
  CONSTRAINT horario_coherente CHECK (hora_fin IS NULL OR hora_fin > hora_inicio),
  CONSTRAINT taller_minimo_personas CHECK (tipo = 'sesion_libre' OR num_personas >= 4)
);

CREATE TABLE piezas (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  codigo      text NOT NULL UNIQUE CHECK (codigo ~ '^HCH-[0-9]{3,}$'),
  cliente_id  bigint NOT NULL REFERENCES clientes(id),
  reserva_id  bigint REFERENCES reservas(id),  -- de qué visita nació la pieza (si se sabe)
  tipo        text NOT NULL,                   -- descripción legible: "Taza pintada con esmaltes"
  notas       text,
  creado_en   timestamptz NOT NULL DEFAULT now()
);

-- Historial de estados: cada transición queda registrada con fecha y autor.
-- El estado "actual" no se guarda en piezas — se deriva (ver vista). Así es
-- imposible que el estado y su historia se contradigan.
CREATE TABLE piezas_estados (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  pieza_id       bigint NOT NULL REFERENCES piezas(id) ON DELETE CASCADE,
  estado         estado_pieza NOT NULL,
  registrado_en  timestamptz NOT NULL DEFAULT now(),
  registrado_por text NOT NULL DEFAULT 'staff'
);

-- ---------- Índices ----------
-- Las llaves foráneas no se indexan solas; estas consultas serán diarias.
CREATE INDEX idx_reservas_cliente ON reservas(cliente_id);
CREATE INDEX idx_reservas_fecha   ON reservas(fecha);
CREATE INDEX idx_piezas_cliente   ON piezas(cliente_id);
CREATE INDEX idx_estados_pieza    ON piezas_estados(pieza_id, registrado_en);

-- ---------- Vistas ----------
-- El endpoint público GET /api/seguimiento/:codigo lee de aquí.
CREATE VIEW v_seguimiento AS
SELECT
  p.codigo,
  p.tipo,
  c.nombre AS artista,           -- solo nombre de pila: privacidad por diseño
  (SELECT e.estado FROM piezas_estados e
    WHERE e.pieza_id = p.id
    ORDER BY e.registrado_en DESC LIMIT 1) AS estado_actual,
  p.id AS pieza_id
FROM piezas p
JOIN clientes c ON c.id = p.cliente_id;
