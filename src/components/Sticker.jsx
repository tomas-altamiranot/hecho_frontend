/* Sticker de papel rasgado — el acento más "hecho a mano" del sistema visual.
   Usar con moderación: badges, estados vacíos, footer. Nunca como bloque de texto largo. */
export default function Sticker({ children, tone = 'cream', className = '' }) {
  return (
    <span className={`sticker sticker-${tone} ${className}`}>{children}</span>
  )
}
