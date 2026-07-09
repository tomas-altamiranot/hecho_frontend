/* Los talleres viven en datos, no en JSX: cuando exista el backend (Fase 3 del
   plan de desarrollo), este archivo se reemplaza por una llamada a la API y la
   agenda se edita desde el panel — sin tocar componentes ni redesplegar. */

export const eventos = [
  {
    id: 'bordado-mascotas',
    nombre: 'Taller de Bordado de Mascotas',
    descripcion: 'Borda el retrato de tu compañero de cuatro patas, puntada a puntada, con guía profesional y todos los materiales.',
    fecha: 'Sábado 25 de julio · 15h00',
    precio: 30,
    cupoMinimo: 4,
    stickerFrase: 'puntada a puntada',
  },
  {
    id: 'club-de-la-taza',
    nombre: 'El Club de la Taza',
    descripcion: 'Nuestra cita mensual: pinta tu taza con esmaltes, déjala en quema y vuelve a estrenarla con un café de la casa.',
    fecha: 'Domingo 2 de agosto · 11h00',
    precio: 30,
    cupoMinimo: 4,
    stickerFrase: 'just Hecho',
  },
  {
    id: 'candles-cocktails',
    nombre: 'Candles & Cocktails',
    descripcion: 'Velas artesanales de noche: moldea, aromatiza y decora la tuya con un cóctel (o mocktail) en la otra mano.',
    fecha: 'Viernes 14 de agosto · 19h00',
    precio: 30,
    cupoMinimo: 4,
    stickerFrase: 'por el Hecho de explorar',
  },
]
