/* Hoja de contactos 4x3 de fotos-src/ para curaduría rápida. Uso interno. */
import sharp from 'sharp'
import { readdir } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'fotos-src'
const CELL = 300
const archivos = (await readdir(SRC)).filter((f) => /^foto\d+\.jpe?g$/i.test(f)).sort()

const celdas = await Promise.all(
  archivos.map(async (f, i) => {
    const img = await sharp(path.join(SRC, f)).resize(CELL, CELL, { fit: 'cover' }).toBuffer()
    const etiqueta = Buffer.from(
      `<svg width="${CELL}" height="${CELL}"><rect x="4" y="4" width="86" height="30" fill="#002f45"/><text x="12" y="26" font-family="Arial" font-size="20" fill="#fcf1a8">${path.parse(f).name}</text></svg>`,
    )
    return sharp(img).composite([{ input: etiqueta }]).toBuffer()
  }),
)

const cols = 4
const rows = Math.ceil(celdas.length / cols)
await sharp({
  create: { width: cols * CELL, height: rows * CELL, channels: 3, background: '#ffffff' },
})
  .composite(celdas.map((input, i) => ({ input, left: (i % cols) * CELL, top: Math.floor(i / cols) * CELL })))
  .jpeg({ quality: 80 })
  .toFile('contact-sheet.jpg')
console.log('contact-sheet.jpg listo')
