import Sticker from '../components/Sticker.jsx'
import TallyEmbed from '../components/TallyEmbed.jsx'

export default function ReservasPage() {
  return (
    <section className="mx-auto max-w-[760px] px-5 py-14 md:py-20 grid gap-8">
      <header className="grid gap-4 justify-items-center text-center">
        <Sticker tone="orange" className="text-xs">a unos minutos de tu espacio</Sticker>
        <p className="eyebrow">Reservas</p>
        <h1 className="text-3xl md:text-5xl font-bold text-balance">
          Tu mesa, tus materiales, tu momento
        </h1>
        <p className="text-navy-500 max-w-[52ch]">
          Completa el formulario y una asesora te contactará por WhatsApp para afinar
          los detalles. Recibirás un recordatorio un día antes de tu visita.
        </p>
      </header>
      <div className="rounded-xl overflow-hidden border-2 border-navy-700 shadow-[4px_4px_0_#002f45]">
        <TallyEmbed />
      </div>
    </section>
  )
}
