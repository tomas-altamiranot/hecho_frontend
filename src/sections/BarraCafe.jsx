import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Foto from '../components/Foto.jsx'
import { fotos } from '../data/fotos.js'
import { ilustraciones } from '../data/ilustraciones.js'

const combos = [
  ['Combo desayuno', '$6.99'],
  ['Picaditas + bebida', '$6.99'],
  ['Pizza + bebida', '$6.99'],
]

export default function BarraCafe() {
  return (
    <section id="barra" className="bg-navy-700 text-yellow-400 border-y-2 border-navy-900">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:py-28 grid gap-10 md:grid-cols-2 items-center">
        <Reveal>
          <div className="grid gap-4">
            <div className="blob overflow-hidden border-2 border-yellow-400 aspect-[4/3]">
              <Foto foto={fotos.mesaCafe} />
            </div>
            <div className="rounded-xl overflow-hidden border-2 border-yellow-400 aspect-[16/6]">
              <Foto foto={fotos.estanteria} />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative grid gap-5">
            <img src={ilustraciones.copaVino} alt="" aria-hidden="true" className="absolute -top-8 right-0 w-14 -rotate-6 select-none hidden md:block" />
            <img src={ilustraciones.vasoCoctel} alt="" aria-hidden="true" className="absolute top-20 -right-6 w-12 rotate-3 select-none hidden lg:block" />
            <p className="eyebrow !text-orange-400">Barra de arte & café</p>
            <h2 className="text-3xl md:text-4xl font-bold text-balance">
              Se pinta mejor con café en la mesa
            </h2>
            <p className="text-navy-100 leading-relaxed">
              Mientras tu pieza toma forma, la barra trabaja para ti: café de origen,
              limonadas, vino y picaditas para compartir. Y si vienes en grupo,
              los combos hacen la cuenta tan simple como el eslogan.
            </p>
            <ul className="grid gap-2">
              {combos.map(([nombre, precio]) => (
                <li key={nombre} className="flex justify-between border-b border-navy-500 pb-2 text-sm">
                  <span className="text-navy-100">{nombre} <span className="text-navy-300">· por persona</span></span>
                  <span className="font-bold tabular-nums">{precio}</span>
                </li>
              ))}
            </ul>
            <div>
              <Button as="a" href="/menu.pdf" target="_blank" rel="noreferrer" variant="light" className="btn-ink-cream">
                Ver el menú completo
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
