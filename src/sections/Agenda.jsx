import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Sticker from '../components/Sticker.jsx'
import Button from '../components/Button.jsx'
import { eventos } from '../data/eventos.js'

export default function Agenda() {
  return (
    <section id="agenda" className="mx-auto max-w-[1200px] px-5 py-20 md:py-28">
      <Reveal>
        <div className="grid gap-4 justify-items-center text-center mb-12">
          <p className="eyebrow">Agenda de eventos</p>
          <h2 className="text-3xl md:text-4xl font-bold text-balance max-w-[26ch]">
            Talleres de temporada, guiados por profesionales
          </h2>
          <p className="text-navy-500 max-w-[52ch]">
            Todos incluyen materiales y proceso completo. No necesitas experiencia previa —
            necesitas ganas y mínimo {eventos[0].cupoMinimo} cómplices.
          </p>
        </div>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {eventos.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.14}>
            <article className="h-full grid gap-4 content-start rounded-xl border-2 border-navy-700 bg-yellow-100 p-6 shadow-[4px_4px_0_#002f45]">
              <Sticker tone={i === 1 ? 'orange' : 'cream'} className="justify-self-start text-xs">
                {e.stickerFrase}
              </Sticker>
              <h3 className="text-xl font-bold text-balance">{e.nombre}</h3>
              <p className="text-sm text-navy-500 leading-relaxed">{e.descripcion}</p>
              <div className="mt-auto grid gap-1 text-sm border-t-2 border-clay-300 pt-3">
                <p className="font-semibold">{e.fecha}</p>
                <p className="text-navy-500">
                  <span className="font-bold text-navy-700 tabular-nums">${e.precio}</span> por persona
                  · mínimo {e.cupoMinimo}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="text-center mt-12">
          <Button as={Link} to="/reservas">Aparta tu cupo</Button>
        </p>
      </Reveal>
    </section>
  )
}
