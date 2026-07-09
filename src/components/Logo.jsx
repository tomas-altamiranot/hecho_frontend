import wordmarkRaw from '../assets/wordmark.svg?raw'

/* El wordmark oficial (la "o" es una taza) como SVG inline para poder teñirlo
   con la paleta vía currentColor — un <img> no permite eso. El SVG original
   viene con relleno crema fijo; aquí se vuelve heredable. */
const svg = wordmarkRaw.replace(/#fcf1a8/gi, 'currentColor')

export default function Logo({ className = '', title = 'hecho — barra de arte y café' }) {
  return (
    <span
      role="img"
      aria-label={title}
      className={`inline-block leading-none [&>svg]:h-full [&>svg]:w-auto ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
