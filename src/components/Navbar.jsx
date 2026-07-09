import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Button from './Button.jsx'

/* Las secciones de la landing se enlazan como /#ancla (funcionan desde
   cualquier página gracias al ScrollManager); Rastrea es página propia. */
const enlaces = [
  ['/#esencia', 'Esencia'],
  ['/#lienzos', 'Lienzos'],
  ['/#barra', 'Barra & Café'],
  ['/#agenda', 'Agenda'],
  ['/rastrea', 'Rastrea'],
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-navy-700/95 backdrop-blur border-b-2 border-navy-900">
      <nav aria-label="Principal" className="mx-auto max-w-[1200px] px-5 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="text-yellow-400 shrink-0" aria-label="Ir al inicio">
          <Logo className="h-7" />
        </Link>
        <ul className="hidden md:flex items-center gap-6 text-sm font-semibold text-navy-100">
          {enlaces.map(([to, label]) => (
            <li key={to}>
              <Link to={to} className="hover:text-orange-400 transition-colors">{label}</Link>
            </li>
          ))}
        </ul>
        <Button as={Link} to="/reservas" variant="light" className="btn-ink-cream !px-4 !py-2 text-sm">Reservar</Button>
      </nav>
    </header>
  )
}
