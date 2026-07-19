# Contrato de API — lo que esta maqueta especifica

Este documento es la especificación del backend que se construirá en la **Fase 3 del Plan
Maestro** (Express + PostgreSQL). La capa `services/api.js` del frontend es la única
puerta a los datos; cuando el backend exista, los componentes no cambian.

Base URL: `VITE_API_URL` (variable de entorno del frontend).

> Nota de alcance (18 jul 2026): el rastreo de piezas (Taza-Tracker) salió del MVP.
> Su contrato — `GET /api/seguimiento/:codigo` y los endpoints admin de piezas —
> quedó preservado íntegro en [`futuro-taza-tracker.md`](./futuro-taza-tracker.md).

## 1. Agenda pública

### `GET /api/eventos`

Lista los talleres **publicados** (`publicado = true`), ordenados por fecha. Es lo que
la sección Agenda consumirá en lugar de `data/eventos.js`.

**200 OK**
```json
[
  {
    "id": 1,
    "nombre": "Taller de Bordado de Mascotas",
    "descripcion": "Borda el retrato de tu compañero de cuatro patas.",
    "categoria": "bordado",
    "fechaHora": "2026-07-25T15:00:00-05:00",
    "precioPorPersona": 30,
    "cupoMinimo": 4
  }
]
```

Los borradores (`publicado = false`) jamás salen por este endpoint.

## 2. Webhook de reservas (Tally → backend)

### `POST /api/webhooks/tally`

Tally lo invoca en cada envío del formulario `5B5ZWP`. El servidor **debe validar la firma**
(`tally-signature`, HMAC-SHA256 del cuerpo con el secreto del webhook) antes de procesar.

Payload de Tally (forma real, campos abreviados):
```json
{
  "eventId": "…",
  "eventType": "FORM_RESPONSE",
  "createdAt": "2026-07-07T21:00:00.000Z",
  "data": {
    "formId": "5B5ZWP",
    "fields": [
      { "key": "…", "label": "¿Cuándo te gustaría visitarnos?", "type": "DATE", "value": "2026-07-12" },
      { "key": "…", "label": "¿Qué tipo de experiencia buscas?", "type": "MULTIPLE_CHOICE", "value": ["Sesión libre"] }
    ]
  }
}
```

Respuestas: `200` (recibido), `401` (firma inválida). Responder rápido y procesar después:
Tally reintenta si no recibe 200.

Procesamiento en Fase 3: upsert de `cliente` (por teléfono) + insert de `reserva` vinculada
(idempotente por `tally_event_id`). Mientras tanto, Tally sigue alimentando Notion con su
integración nativa — este webhook no la reemplaza, la complementa.

## 3. Endpoints administrativos (fuera del alcance de la maqueta)

Para el panel de Elena y Sol (Fase 3, requieren JWT):

- `POST /api/auth/login` → token
- `GET/POST/PUT /api/eventos` (agenda editable sin developer; el GET admin incluye borradores)
- `GET/PUT /api/reservas` (revisar y avanzar el estado del ciclo de vida de cada reserva)

Al confirmar una reserva, el backend dispara la notificación de WhatsApp al cliente (ADR-002).

Regla no negociable: **ningún endpoint de escritura acepta peticiones sin autenticación
verificada en el servidor** — la lección central de la auditoría de julio 2026.
