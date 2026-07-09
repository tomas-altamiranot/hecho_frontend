/* Cinta continua con las frases de marca — motivo tomado de la página de
   inspiración del sistema de diseño (Claude Design). El contenido se duplica
   para que el bucle sea invisible; la animación respeta reduced-motion vía
   la regla global de index.css. */
const frases = ['less perfecto', 'more hecho', 'selebramos lo imperfecto', 'just hecho']

export default function Marquee() {
  return (
    <div className="marquee bg-navy-700 text-yellow-400 border-y-2 border-navy-900 py-3" aria-hidden="true">
      <div className="marquee-track font-(family-name:--font-label) text-lg tracking-wide">
        {[...frases, ...frases].map((f, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 whitespace-nowrap">
            {f} <span className="text-orange-400">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}
