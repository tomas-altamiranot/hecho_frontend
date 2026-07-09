# Contrato de API — lo que esta maqueta simula

Este documento es la especificación del backend que se construirá en la **Fase 3 del Plan
Maestro** (Express + PostgreSQL). La maqueta ya consume estas formas desde
`services/api.js`; cuando el backend exista, los componentes no cambian.

Base URL: `VITE_API_URL` (variable de entorno del frontend).

## 1. Taza-Tracker

### `GET /api/seguimiento/:codigo`

Consulta pública del estado de una pieza. `:codigo` con formato `HCH-000` (case-insensitive,
el servidor normaliza).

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

Estados canónicos (en orden): `Registrada → Secando → En horno → Lista para retirar`.
El historial guarda **cada transición con fecha** (no solo el estado vigente): así el
cliente ve el viaje completo y el negocio puede medir cuánto tarda cada etapa.

Nota de privacidad: la respuesta pública expone solo el nombre de pila del artista.
Teléfono y datos de contacto jamás salen por este endpoint.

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

Procesamiento en Fase 3: upsert de `cliente` (por teléfono) + insert de `reserva` vinculada.
Mientras tanto, Tally sigue alimentando Notion con su integración nativa — este webhook
no la reemplaza, la complementa.

## 3. Endpoints administrativos (fuera del alcance de la maqueta)

Para el panel de Elena y Sol (Fase 3, requieren JWT):

- `POST /api/auth/login` → token
- `POST /api/piezas` (registrar pieza, genera código + QR)
- `PUT /api/piezas/:codigo/estado` (avanzar estado; dispara WhatsApp al llegar a "Lista para retirar")
- `GET/POST/PUT /api/eventos` (agenda editable sin developer)

Regla no negociable: **ningún endpoint de escritura acepta peticiones sin autenticación
verificada en el servidor** — la lección central de la auditoría de julio 2026.
