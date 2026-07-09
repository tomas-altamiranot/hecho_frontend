import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import Sticker from '../components/Sticker.jsx'
import Button from '../components/Button.jsx'
import { ilustraciones } from '../data/ilustraciones.js'

/* Los acentos flotantes del hero son las ilustraciones a mano de la dirección
   de arte (sillas, taza, patrones) — no formas genéricas. Flotan suave con
   Framer; decorativas, así que aria-hidden. */
function Flotante({ src, className, delay = 0, girar = 3 }) {
  const reduce = useReducedMotion()
  return (
    <motion.img
      src={src}
      alt=""
      aria-hidden="true"
      className={`absolute select-none pointer-events-none ${className}`}
      animate={reduce ? undefined : { y: [0, -12, 0], rotate: [0, girar, 0] }}
      transition={{ duration: 7, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <Flotante src={ilustraciones.patronSillas} className="w-40 md:w-56 -top-10 -left-10 opacity-90" girar={-2} />
      <Flotante src={ilustraciones.taza} className="w-28 md:w-40 top-24 -right-4 md:right-[6%]" delay={1.2} />
      <Flotante src={ilustraciones.sillaNaranja} className="w-20 md:w-28 bottom-10 left-[6%]" delay={2.2} girar={-4} />
      <Flotante src={ilustraciones.patronEslabones} className="w-24 md:w-36 -bottom-8 right-[18%] opacity-80 hidden sm:block" delay={3} girar={2} />

      <div className="relative mx-auto max-w-[1200px] px-5 py-24 md:py-36 grid gap-8 justify-items-center text-center">
        <Sticker tone="orange" className="text-sm">barra de arte & café · cumbayá</Sticker>
        <h1 className="text-navy-700">
          <Logo className="h-20 md:h-32" title="hecho" />
          <span className="sr-only">hecho</span>
        </h1>
        <p className="text-2xl md:text-4xl font-bold max-w-[18ch] text-balance leading-snug">
          No busques perfecto, <span className="text-orange-600">simplemente hecho.</span>
        </p>
        <p className="text-navy-500 max-w-[46ch] text-lg">
          Pinta una taza, borda a tu mascota, modela desde cero — con un café de la casa
          en la otra mano. Aquí el arte no se exige, se disfruta.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button as={Link} to="/reservas" className="text-lg">Reservar mi espacio</Button>
          <Button as={Link} to="/rastrea" variant="ghost">Rastrear mi pieza</Button>
        </div>
      </div>
    </section>
  )
}
