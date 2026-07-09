import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import { stickers } from '../data/ilustraciones.js'

/* Cierre de la landing: las dos acciones importantes viven en sus propias
   páginas (/reservas y /rastrea); esta sección solo invita. */
export default function ReservaCTA() {
  return (
    <section id="rastrea" className="bg-yellow-200 border-t-2 border-navy-700">
      <Reveal>
        <h2 className="text-center text-3xl md:text-5xl font-bold text-balance max-w-[22ch] mx-auto px-5 pt-20 md:pt-28">
          Nada está completo hasta que está <span className="text-orange-600">hecho.</span>
        </h2>
      </Reveal>
      <div className="mx-auto max-w-[1200px] px-5 py-14 md:py-20 grid gap-8 md:grid-cols-2">
        <Reveal>
          <div className="h-full grid gap-4 content-start rounded-xl border-2 border-navy-700 bg-paper p-8 shadow-[4px_4px_0_#002f45]">
            <p className="eyebrow">Reserva</p>
            <h2 className="text-2xl md:text-3xl font-bold text-balance">Tu mesa, tus materiales, tu momento</h2>
            <p className="text-navy-500">
              Cuéntanos cuándo vienes, cuántos son y qué quieren crear. Una asesora
              afina contigo los detalles por WhatsApp.
            </p>
            <div className="mt-auto pt-2"><Button as={Link} to="/reservas">Reservar mi espacio</Button></div>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="h-full grid gap-4 content-start rounded-xl border-2 border-navy-700 bg-paper p-8 shadow-[4px_4px_0_#002f45]">
            <p className="eyebrow">Taza-Tracker</p>
            <h2 className="text-2xl md:text-3xl font-bold text-balance">¿Cómo va tu obra en el horno?</h2>
            <p className="text-navy-500">
              Ingresa el código de tu etiqueta y mira el viaje de tu pieza:
              secado, horno y lista para retirar.
            </p>
            <div className="mt-auto pt-2"><Button as={Link} to="/rastrea" variant="ghost">Rastrear mi pieza</Button></div>
          </div>
        </Reveal>
      </div>
      <p className="text-center pb-14">
        <img src={stickers.justHecho} alt="just hecho" className="inline-block w-40 rotate-2 select-none" />
      </p>
    </section>
  )
}
