import { useParams } from 'react-router-dom'
import Tracker from '../components/Tracker.jsx'
import { stickers } from '../data/ilustraciones.js'

export default function RastreaPage() {
  /* /rastrea/HCH-001 → los QR de las etiquetas llevarán directo al timeline */
  const { codigo } = useParams()
  return (
    <section className="bg-yellow-200 min-h-[70vh]">
      <div className="mx-auto max-w-[760px] px-5 py-14 md:py-20 grid gap-8">
        <header className="grid gap-4 justify-items-center text-center">
          <p className="eyebrow">Taza-Tracker</p>
          <h1 className="text-3xl md:text-5xl font-bold text-balance">Rastrea tu pieza</h1>
          <p className="text-navy-500 max-w-[48ch]">
            Tu obra pasa por secado, horno y esmaltado durante ~15 días.
            Aquí puedes ver en qué parte del viaje va.
          </p>
        </header>
        <Tracker codigoInicial={codigo ?? ''} />
        <p className="text-center">
          <img src={stickers.selebramos} alt="de hecho, selebramos lo imperfecto" className="inline-block w-52 -rotate-2 select-none" />
        </p>
      </div>
    </section>
  )
}
