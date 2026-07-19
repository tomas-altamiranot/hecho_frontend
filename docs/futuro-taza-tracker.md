# Futuro · Taza-Tracker (rastreo de piezas) — diseño preservado

> **Estado: fuera del alcance del MVP** (decisión del 18 jul 2026).
> Se descartó por decisión de diseño y por la fricción logística de mantener
> actualizados los estados y generar códigos QR por pieza. Este documento
> preserva el diseño completo — contrato de API, modelo de datos y UX — para
> reactivarlo sin rediseñar si algún día vuelve a ser factible.
> El código de la maqueta que lo implementaba vive en el historial de git
> (rama `main` previa a la rama `feature/optimizacion-hecho`).

## 1. Qué era

Rastreo público del estado de una pieza de cerámica de quema: el cliente pinta
su taza, el staff la registra con un código `HCH-000`, y una etiqueta térmica
con QR lleva a `/rastrea/HCH-001`, donde un timeline muestra el viaje:
**Registrada → Secando → En horno → Lista para retirar** (+ `retirada` como
estado interno). Al llegar a "Lista para retirar" se dispararía un WhatsApp
automático: "tu pieza está lista, ven por un café".

## 2. UX preservada (frontend)

- Página `/rastrea` con buscador de código (formato `HCH-000`, case-insensitive)
  y `/rastrea/:codigo` como deep-link para los QR de las etiquetas.
- Componente `Tracker`: input + botón "Rastrear", estados de UI
  (`inactivo | buscando | encontrada | no-encontrada`), timeline vertical con
  fecha por transición y mensaje de error amable con sugerencia de ejemplo.
- Tarjeta de invitación en el cierre de la landing (junto a la de Reserva) y
  enlace "Rastrea" en la navegación.

## 3. Contrato de API preservado

### `GET /api/seguimiento/:codigo` (público)

**200 OK**
```json
{
  "codigo": "HCH-002",
  "tipo": "Plato de cerámica de quema",
  "artista": "Andrés",
  "estadoActual": "En horno",
  "historial": [
    { "estado": "Registrada", "fecha": "2026-06-29" },
    { "estado": "Secando", "fecha": "2026-07-01" },
    { "estado": "En horno", "fecha": "2026-07-05" }
  ]
}
```

**404 Not Found** — `{ "error": "NO_ENCONTRADA" }`

Privacidad por diseño: la respuesta pública expone **solo el nombre de pila**
del artista. Teléfono y datos de contacto jamás salen por este endpoint.

### Endpoints administrativos (JWT obligatorio)

- `POST /api/piezas` — registrar pieza; genera código + QR.
- `PUT /api/piezas/:codigo/estado` — avanzar estado; al llegar a
  `lista_para_retirar` dispara la notificación de WhatsApp.

## 4. Modelo de datos preservado (PostgreSQL)

Principio: el estado "actual" **no se guarda** — se deriva del historial, así
es imposible que estado e historia se contradigan.

```sql
CREATE TYPE estado_pieza AS ENUM (
  'registrada', 'secando', 'en_horno', 'lista_para_retirar', 'retirada'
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

-- Cada transición queda registrada con fecha y autor.
CREATE TABLE piezas_estados (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  pieza_id       bigint NOT NULL REFERENCES piezas(id) ON DELETE CASCADE,
  estado         estado_pieza NOT NULL,
  registrado_en  timestamptz NOT NULL DEFAULT now(),
  registrado_por text NOT NULL DEFAULT 'staff'
);

CREATE INDEX idx_piezas_cliente ON piezas(cliente_id);
CREATE INDEX idx_estados_pieza  ON piezas_estados(pieza_id, registrado_en);

-- El endpoint público leería de esta vista.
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
```

Relaciones con el modelo vigente: `CLIENTE ||--o{ PIEZA` (un cliente es autor
de muchas piezas) y `RESERVA |o--o{ PIEZA` (una pieza puede nacer de una visita).

## 5. Checklist de reactivación

1. Reincorporar el SQL de arriba a `db/schema.sql` (+ seed con piezas de ejemplo).
2. Implementar los 3 endpoints del §3 en el backend (el público lee `v_seguimiento`).
3. Restaurar `Tracker.jsx`, `RastreaPage.jsx` y las rutas `/rastrea[/:codigo]`
   desde el historial de git; reconectar `services/api.js` con `buscarPieza()`.
4. Resolver la logística que motivó el descarte: quién actualiza estados en el
   taller, con qué dispositivo, y cómo se imprimen las etiquetas QR
   (**requiere dominio propio confirmado antes de imprimir**).
5. Conectar la notificación de WhatsApp al pasar a `lista_para_retirar`.
