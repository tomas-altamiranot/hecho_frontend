/* Imagen responsiva estándar del sitio: srcset + lazy loading por defecto.
   `sizes` describe el ancho real que la foto ocupa en el layout — sin él,
   el navegador descargaría siempre la versión más grande. */
export default function Foto({ foto, sizes = '(min-width: 768px) 50vw, 100vw', eager = false, className = '' }) {
  return (
    <img
      src={foto.src}
      srcSet={foto.srcSet}
      sizes={sizes}
      alt={foto.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={foto.pos ? { objectPosition: foto.pos } : undefined}
      className={`block w-full h-full object-cover ${className}`}
    />
  )
}
