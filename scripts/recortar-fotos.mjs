/* Recorta las fotos que traen gráficos de IG horneados, dejando solo la zona
   fotográfica limpia, y regenera sus WebP. Los recortes son fracciones del
   original (left, top, width, height en 0–1). */
import sharp from 'sharp'
import path from 'node:path'

const RECORTES = {
  foto16: { left: 0.04, top: 0.62, width: 0.78, height: 0.38 }, // manos en arcilla (sin letras ni teléfono)
  foto21: { left: 0, top: 0.13, width: 1, height: 0.42 },       // artista en caballete (sin logo ni badge)
  foto22: { left: 0, top: 0.37, width: 1, height: 0.63 },       // bordado de perro (sin banner)
  foto23: { left: 0, top: 0.48, width: 1, height: 0.52 },    // mesa con café (sin frase)
  foto27: { left: 0, top: 0.08, width: 0.55, height: 0.92 }, // ceramista (sin panel derecho)
}
const ANCHOS = [480, 960, 1600]

for (const [id, r] of Object.entries(RECORTES)) {
  const origen = path.join('fotos-src', `${id}.jpg`)
  const meta = await sharp(origen).metadata()
  const left = Math.round(meta.width * r.left)
  const top = Math.round(meta.height * r.top)
  const region = {
    left,
    top,
    width: Math.min(Math.round(meta.width * r.width), meta.width - left),
    height: Math.min(Math.round(meta.height * r.height), meta.height - top),
  }
  for (const ancho of ANCHOS) {
    await sharp(origen).extract(region)
      .resize({ width: ancho, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join('src/assets/fotos', `${id}-${ancho}.webp`))
  }
  console.log(`✓ ${id} recortada y regenerada`)
}
