const base =
  'inline-flex items-center justify-center gap-2 font-bold rounded-xl px-6 py-3 text-base cursor-pointer'

const variantes = {
  /* Primario: naranja arcilla + sombra "ink" — la firma del design system */
  primary: `${base} btn-ink bg-orange-500 text-navy-800 border-2 border-navy-700`,
  /* Fantasma: para fondos claros */
  ghost: `${base} border-2 border-navy-700 text-navy-700 hover:bg-yellow-300 transition-colors`,
  /* Sobre fondos navy */
  light: `${base} btn-ink bg-yellow-400 text-navy-800 border-2 border-navy-800`,
}

export default function Button({ variant = 'primary', as: Tag = 'button', className = '', ...props }) {
  return <Tag className={`${variantes[variant]} ${className}`} {...props} />
}
