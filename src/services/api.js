/* Capa de servicios: la ÚNICA puerta entre la interfaz y los datos.
   Hoy responde con mocks; en Fase 3 cada función se reemplaza por un fetch
   real contra VITE_API_URL sin tocar ningún componente. Ese aislamiento es
   el motivo de que este archivo exista. */

import { piezasMock } from '../data/piezas.mock.js'

// En producción: la URL del backend llega por variable de entorno, nunca hardcodeada.
const API_URL = import.meta.env.VITE_API_URL ?? '/api'

const LATENCIA_SIMULADA_MS = 600

/** Busca una pieza por su código de rastreo (formato HCH-000).
 *  Contrato real futuro: GET `${API_URL}/seguimiento/${codigo}` → 200 | 404
 *  (ver docs/api-contract.md) */
export function buscarPieza(codigo) {
  const normalizado = codigo.trim().toUpperCase()
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const pieza = piezasMock[normalizado]
      if (pieza) resolve(pieza)
      else reject(new Error('NO_ENCONTRADA'))
    }, LATENCIA_SIMULADA_MS)
  })
}

export { API_URL }
