/* Convierte las fotos originales (fotos-src/) a WebP en tres tamaños para srcset.
   Se corre una vez por lote de fotos nuevas: `npm run fotos`.
   Los originales de Instagram pesan hasta 1.8 MB; el sitio no debe servir eso jamás. */
import sharp from 'sharp'
import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'fotos-src'
const OUT = 'src/assets/fotos'
const ANCHOS = [480, 960, 1600]

await mkdir(OUT, { recursive: true })
const archivos = (await readdir(SRC)).filter((f) => /\.jpe?g$/i.test(f))

for (const archivo of archivos) {
  const nombre = path.parse(archivo).name
  for (const ancho of ANCHOS) {
    await sharp(path.join(SRC, archivo))
      .resize({ width: ancho, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(OUT, `${nombre}-${ancho}.webp`))
  }
  console.log(`✓ ${nombre} → ${ANCHOS.join('/')}px`)
}
