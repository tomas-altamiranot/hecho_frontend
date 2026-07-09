import Hero from '../sections/Hero.jsx'
import Marquee from '../components/Marquee.jsx'
import Esencia from '../sections/Esencia.jsx'
import Receta from '../sections/Receta.jsx'
import Lienzos from '../sections/Lienzos.jsx'
import BarraCafe from '../sections/BarraCafe.jsx'
import Agenda from '../sections/Agenda.jsx'
import ReservaCTA from '../sections/ReservaCTA.jsx'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Esencia />
      <Receta />
      <Lienzos />
      <BarraCafe />
      <Agenda />
      <ReservaCTA />
    </>
  )
}
