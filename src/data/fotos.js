/* Manifiesto de fotografía curada (de portafolio_imagenes_IG, sesión de curaduría jul 2026).
   Cada foto existe en 480/960/1600px WebP generados por scripts/optimize-images.mjs.
   El alt describe la escena real: accesibilidad no es opcional. */

const archivos = import.meta.glob('../assets/fotos/*.webp', { eager: true, import: 'default' })

function srcset(id) {
  const url = (w) => archivos[`../assets/fotos/${id}-${w}.webp`]
  return {
    src: url(960),
    srcSet: `${url(480)} 480w, ${url(960)} 960w, ${url(1600)} 1600w`,
  }
}

export const fotos = {
  entrada: { ...srcset('foto13'), alt: 'Entrada de Hecho en Plaza Briza: el letrero iluminado y el taller lleno de gente creando al fondo' },
  fachada: { ...srcset('foto20'), alt: 'Fachada de Hecho con su terraza rodeada de vegetación en Plaza Briza, Cumbayá' },
  mural: { ...srcset('foto17'), alt: 'Un artista sobre una escalera pinta un mural de líneas onduladas en el taller' },
  /* Estas fotos traían gráficos del post de IG horneados; los recortes limpios
     se hacen en origen con scripts/recortar-fotos.mjs (nunca con object-position). */
  arcilla: { ...srcset('foto16'), alt: 'Manos amasando arcilla roja sobre la mesa de trabajo' },
  caballete: { ...srcset('foto21'), alt: 'Una artista pinta su lienzo en caballete dentro del taller' },
  bordado: { ...srcset('foto22'), alt: 'Retrato bordado de un perro montado en un bastidor de madera' },
  mesaCafe: { ...srcset('foto23'), alt: 'Mesa de sesión libre: pinceles, paleta de colores y un café de la casa' },
  madera: { ...srcset('foto24'), alt: 'Manos decorando figuras de madera con pintura acrílica' },
  evento: { ...srcset('foto26'), alt: 'Un grupo celebra su evento con una selfie frente al mural de la barra' },
  ceramica: { ...srcset('foto27'), alt: 'Una artista modela su pieza de cerámica desde cero' },
  estanteria: { ...srcset('foto12'), alt: 'Estantería de la barra con pinceles, pinturas y cerámicas listas para usar' },
}
