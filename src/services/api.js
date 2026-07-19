/* Capa de servicios: la ÚNICA puerta entre la interfaz y los datos.
   Hoy la maqueta funciona con datos estáticos (src/data/); en Fase 3 cada
   función que se agregue aquí hará fetch real contra VITE_API_URL sin tocar
   ningún componente. Ese aislamiento es el motivo de que este archivo exista.

   Primer candidato: GET `${API_URL}/eventos` para que la Agenda deje de leer
   src/data/eventos.js (ver docs/api-contract.md). */

// En producción: la URL del backend llega por variable de entorno, nunca hardcodeada.
const API_URL = import.meta.env.VITE_API_URL ?? '/api'

export { API_URL }
