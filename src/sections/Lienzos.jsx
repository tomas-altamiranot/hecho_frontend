import Reveal from '../components/Reveal.jsx'
import Foto from '../components/Foto.jsx'
import { fotos } from '../data/fotos.js'
import { stickers } from '../data/ilustraciones.js'

/* Galería masonry asimétrica vía CSS columns: el flujo vertical desigual es
   deliberado — una galería de arte no alinea sus cuadros en una grilla perfecta. */
const piezas = [
  { foto: fotos.ceramica, soporte: 'Cerámica', detalle: 'Tazas, vajillas y personajes desde cero' },
  { foto: fotos.madera, soporte: 'Madera', detalle: 'Figuras para pintar y llevarte el mismo día' },
  { foto: fotos.bordado, soporte: 'Textiles', detalle: 'Borda a tu mascota, puntada a puntada' },
  { foto: fotos.caballete, soporte: 'Lienzo', detalle: 'Acrílicos, caballete y tu poder creativo' },
  { foto: fotos.arcilla, soporte: 'Arcilla', detalle: 'Modela con las manos, deja que respire' },
  { foto: fotos.mural, soporte: 'El espacio', detalle: 'Hasta las paredes están hechas a mano' },
]

export default function Lienzos() {
  return (
    <section id="lienzos" className="mx-auto max-w-[1200px] px-5 py-20 md:py-28">
      <Reveal>
        <div className="grid gap-4 justify-items-center text-center mb-12">
          <p className="eyebrow">Nuestros lienzos</p>
          <h2 className="text-3xl md:text-4xl font-bold text-balance max-w-[24ch]">
            Elige tu soporte, nosotros ponemos el resto
          </h2>
        </div>
      </Reveal>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5">
        {piezas.map((p, i) => (
          <Reveal key={p.soporte} delay={(i % 3) * 0.12}>
            <figure className="break-inside-avoid rounded-xl overflow-hidden border-2 border-navy-700 bg-white shadow-[4px_4px_0_#002f45]">
              <div className={i % 2 === 0 ? 'aspect-[4/5]' : 'aspect-square'}>
                <Foto foto={p.foto} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </div>
              <figcaption className="p-4 flex items-baseline justify-between gap-3">
                <span className="font-bold">{p.soporte}</span>
                <span className="text-sm text-navy-500 text-right">{p.detalle}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="text-center mt-10">
          <img src={stickers.porElHecho} alt="por el Hecho de explorar" className="inline-block w-48 -rotate-2 select-none" />
        </p>
      </Reveal>
    </section>
  )
}
