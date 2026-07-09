/* Ilustraciones a mano de Sol (recursos visuales/C.RECURSOS VISUALES/SVG (new)).
   Traen los colores de marca dentro del propio SVG, así que se usan como <img>.
   Son decorativas: siempre con aria-hidden en el punto de uso. */

const archivos = import.meta.glob('../assets/ilustraciones/*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
})

const url = (nombre) => archivos[`../assets/ilustraciones/${nombre}.svg`]

export const ilustraciones = {
  taza: url('taza-cafe-crema'),
  sillaNaranja: url('silla-naranja'),
  sillaCrema: url('silla-crema'),
  copaVino: url('copa-vino-crema'),
  vasoCoctel: url('vaso-coctel-naranja'),
  vasija: url('ceramica_naranja'),
  ramoFlores: url('ramo-flores'),
  patronSillas: url('patron-sillas-naranja-circulo'),
  patronEslabones: url('patron-eslabones-circulo'),
}

/* Los 5 stickers oficiales de frase, tal como los dibujó la dirección de arte */
export const stickers = {
  lessPerfecto: url('sticker-less-perfecto'),
  dontMakeIt: url('sticker-dont-make-it-perfecto'),
  porElHecho: url('sticker-por-el-hecho-de-explorar'),
  selebramos: url('sticker-selebramos-lo-imperfecto'),
  justHecho: url('sticker-just-hecho'),
}
