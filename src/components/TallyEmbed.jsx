import { useEffect, useRef } from 'react'

/* Integración "página completa" según la documentación oficial de Tally:
   iframe con data-tally-src + el script de embeds, que ajusta la altura
   dinámicamente (dynamicHeight=1) para que el formulario nunca tenga
   doble scroll. El formulario sigue viviendo en Tally — aquí solo se hospeda. */
const TALLY_FORM_ID = '5B5ZWP'
const EMBED_SRC = 'https://tally.so/widgets/embed.js'

export default function TallyEmbed() {
  const iframeRef = useRef(null)

  useEffect(() => {
    if (window.Tally) window.Tally.loadEmbeds()
    else if (!document.querySelector(`script[src="${EMBED_SRC}"]`)) {
      const s = document.createElement('script')
      s.src = EMBED_SRC
      s.async = true
      s.onload = () => window.Tally?.loadEmbeds()
      document.body.appendChild(s)
    }
    // Red de seguridad: el script hidrata con un IntersectionObserver; si por
    // cualquier motivo no lo hizo (pestaña en segundo plano, bloqueo del script),
    // cargamos el formulario directo — sin altura dinámica, pero funcional.
    const fallback = setTimeout(() => {
      const f = iframeRef.current
      if (f && !f.src) f.src = f.dataset.tallySrc
    }, 2500)
    return () => clearTimeout(fallback)
  }, [])

  /* Sin transparentBackground: el formulario debe traer SU fondo. Con fondo
     transparente, sus letras claras caían sobre nuestra tarjeta blanca y
     desaparecían — el bug reportado el 7 jul. */
  return (
    <iframe
      ref={iframeRef}
      data-tally-src={`https://tally.so/embed/${TALLY_FORM_ID}?alignLeft=1&hideTitle=1&dynamicHeight=1&formEventsForwarding=1`}
      loading="lazy"
      width="100%"
      height="700"
      title="Formulario de reservas de Hecho"
      className="border-0"
    />
  )
}
