/* Hoja de contactos de los SVG de "SVG (new)" para identificarlos y renombrarlos. */
import sharp from 'sharp'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const SRC = process.argv[2]
const CELL = 220
const archivos = (await readdir(SRC)).filter((f) => f.endsWith('.svg')).sort()

const celdas = []
for (const f of archivos) {
  try {
    // fondo navy para ver ilustraciones crema; densidad alta para nitidez
    const img = await sharp(await readFile(path.join(SRC, f)), { density: 72 })
      .resize(CELL, CELL - 30, { fit: 'inside' })
      .flatten({ background: '#0a3d55' })
      .toBuffer()
    const meta = await sharp(img).metadata()
    const etiqueta = Buffer.from(
      `<svg width="${CELL}" height="${CELL}"><rect width="${CELL}" height="${CELL}" fill="#0a3d55"/><rect y="${CELL - 26}" width="${CELL}" height="26" fill="#002233"/><text x="6" y="${CELL - 8}" font-family="Arial" font-size="15" fill="#fcf1a8">${path.parse(f).name}</text></svg>`,
    )
    celdas.push(await sharp(etiqueta).composite([{ input: img, left: Math.round((CELL - meta.width) / 2), top: Math.round((CELL - 30 - meta.height) / 2) }]).toBuffer())
  } catch (e) {
    console.log(`✗ ${f}: ${e.message}`)
  }
}

const cols = 6
const rows = Math.ceil(celdas.length / cols)
await sharp({ create: { width: cols * CELL, height: rows * CELL, channels: 3, background: '#0a3d55' } })
  .composite(celdas.map((input, i) => ({ input, left: (i % cols) * CELL, top: Math.floor(i / cols) * CELL })))
  .jpeg({ quality: 82 })
  .toFile('svg-sheet.jpg')
console.log(`✓ ${celdas.length} SVGs en svg-sheet.jpg`)
