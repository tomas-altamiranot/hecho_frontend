/* Datos simulados del Taza-Tracker. En producción este archivo desaparece:
   la fuente real será GET /api/seguimiento/:codigo (ver docs/api-contract.md). */

export const ESTADOS = ['Registrada', 'Secando', 'En horno', 'Lista para retirar']

export const piezasMock = {
  'HCH-001': {
    codigo: 'HCH-001',
    tipo: 'Taza pintada con esmaltes',
    artista: 'María José',
    estadoActual: 'Lista para retirar',
    historial: [
      { estado: 'Registrada', fecha: '2026-06-20' },
      { estado: 'Secando', fecha: '2026-06-22' },
      { estado: 'En horno', fecha: '2026-06-28' },
      { estado: 'Lista para retirar', fecha: '2026-07-02' },
    ],
  },
  'HCH-002': {
    codigo: 'HCH-002',
    tipo: 'Plato de cerámica de quema',
    artista: 'Andrés',
    estadoActual: 'En horno',
    historial: [
      { estado: 'Registrada', fecha: '2026-06-29' },
      { estado: 'Secando', fecha: '2026-07-01' },
      { estado: 'En horno', fecha: '2026-07-05' },
    ],
  },
  'HCH-003': {
    codigo: 'HCH-003',
    tipo: 'Personaje modelado desde cero',
    artista: 'Valentina',
    estadoActual: 'Secando',
    historial: [
      { estado: 'Registrada', fecha: '2026-07-03' },
      { estado: 'Secando', fecha: '2026-07-05' },
    ],
  },
  'HCH-004': {
    codigo: 'HCH-004',
    tipo: 'Vajilla familiar (4 piezas)',
    artista: 'Familia Cevallos',
    estadoActual: 'Registrada',
    historial: [{ estado: 'Registrada', fecha: '2026-07-06' }],
  },
}
