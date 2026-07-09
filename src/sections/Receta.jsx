import Reveal from '../components/Reveal.jsx'
import { ilustraciones } from '../data/ilustraciones.js'

/* "Crea arte como una receta" — concepto de la página de inspiración del
   sistema de diseño: pasos simples, ingredientes accesibles, cero solemnidad.
   Cada paso lleva una ilustración a mano de la dirección de arte. */
const pasos = [
  ['Elige tu receta', 'Cerámica, pintura, madera o bordado. Sin experiencia previa — la receta trae todo.', ilustraciones.vasija],
  ['Toma un café', 'Café de la casa, limonadas o vino mientras tu obra toma forma.', ilustraciones.taza],
  ['Hazlo con las manos', 'Sin miedo a ensuciarte: aquí el error bonito es bienvenido.', ilustraciones.ramoFlores],
]

export default function Receta() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-20 md:py-24">
      <Reveal>
        <div className="grid gap-3 justify-items-center text-center mb-12">
          <p className="eyebrow">Tu receta creativa</p>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">
            Crea arte como una receta
          </h2>
          <p className="text-navy-500 max-w-[48ch]">
            Instrucciones simples, ingredientes accesibles y libertad para explorar.
          </p>
        </div>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {pasos.map(([titulo, texto, dibujo], i) => (
          <Reveal key={titulo} delay={i * 0.14}>
            <div className="relative h-full grid gap-3 content-start rounded-xl border-2 border-navy-700 bg-white p-6 shadow-[4px_4px_0_#002f45]">
              <img src={dibujo} alt="" aria-hidden="true" className="absolute -top-6 right-4 w-16 rotate-6 select-none" />
              <span className="blob w-12 h-12 grid place-items-center bg-orange-500 border-2 border-navy-700 font-(family-name:--font-label) text-xl text-navy-800">
                {i + 1}
              </span>
              <h3 className="text-xl font-bold">{titulo}</h3>
              <p className="text-sm text-navy-500 leading-relaxed">{texto}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
