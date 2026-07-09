import Logo from './Logo.jsx'
import { stickers, ilustraciones } from '../data/ilustraciones.js'

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-yellow-400">
      <div className="mx-auto max-w-[1200px] px-5 py-14 grid gap-10 md:grid-cols-3">
        <div className="grid gap-4 content-start">
          <Logo className="h-9" />
          <p className="text-sm text-navy-100 max-w-[28ch]">
            Barra de arte y café. Un refugio creativo en Plaza Briza, Cumbayá — Quito, Ecuador.
          </p>
        </div>
        <div className="grid gap-2 content-start text-sm">
          <p className="eyebrow !text-orange-400">Visítanos</p>
          <p className="text-navy-100">Plaza Briza de Cumbayá<br />Mar – Dom · 9:00 – 20:00</p>
          <a href="https://www.instagram.com/hecho_ecu/" target="_blank" rel="noreferrer" className="font-semibold hover:text-orange-400 transition-colors">@hecho_ecu</a>
        </div>
        <div className="content-start grid gap-4 justify-items-start">
          <img src={stickers.lessPerfecto} alt="less perfecto, more hecho" className="w-40 -rotate-2 select-none" />
          <img src={ilustraciones.sillaCrema} alt="" aria-hidden="true" className="w-16 ml-24 rotate-6 select-none" />
        </div>
      </div>
      <p className="text-center text-xs text-navy-300 pb-6">© 2026 hecho · Hecho con amor (y esmaltes) en Cumbayá</p>
    </footer>
  )
}
