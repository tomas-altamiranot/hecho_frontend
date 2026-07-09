import Reveal from '../components/Reveal.jsx'
import Sticker from '../components/Sticker.jsx'
import Foto from '../components/Foto.jsx'
import { fotos } from '../data/fotos.js'

export default function Esencia() {
  return (
    <section id="esencia" className="bg-clay-100 border-y-2 border-navy-700">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:py-28 grid gap-10 md:grid-cols-2 items-center">
        <Reveal>
          <div className="grid gap-5">
            <p className="eyebrow">Nuestra esencia</p>
            <h2 className="text-3xl md:text-4xl font-bold text-balance">
              Un refugio creativo atendido con amor
            </h2>
            <p className="text-navy-500 leading-relaxed">
              Hecho nació de una idea simple: que crear con las manos despeja la mente.
              Elena te recibe con café recién pasado, te acomoda entre pinceles y esmaltes,
              y te recuerda lo único que importa aquí — que tu pieza no tiene que quedar
              perfecta, tiene que quedar tuya.
            </p>
            <p className="text-navy-500 leading-relaxed">
              Ven sola, en cita, con tu familia o con toda la oficina. El delantal te lo
              ponemos nosotros; el artista ya lo traes puesto.
            </p>
            <div><Sticker tone="navy">te susurra, no te grita</Sticker></div>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="grid gap-4">
            <div className="blob overflow-hidden border-2 border-navy-700 aspect-[4/3]">
              <Foto foto={fotos.entrada} />
            </div>
            <div className="rounded-xl overflow-hidden border-2 border-navy-700 aspect-[16/7] shadow-[4px_4px_0_#002f45]">
              <Foto foto={fotos.fachada} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
