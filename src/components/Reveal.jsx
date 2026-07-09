import { motion, useReducedMotion } from 'framer-motion'

/* Entrada al scroll estándar del sitio: sutil, orgánica, una sola vez.
   Centralizada aquí para que todas las secciones respiren igual y el
   respeto a prefers-reduced-motion viva en un solo lugar. */
export default function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
