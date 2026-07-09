/* Tira de verificación de los recortes horneados. Uso interno. */
import sharp from 'sharp'
const ids = ['foto16', 'foto21', 'foto22', 'foto23', 'foto27']
const cells = []
for (const id of ids) {
  const img = await sharp(`src/assets/fotos/${id}-480.webp`).resize(250, 250, { fit: 'inside' }).toBuffer()
  const et = Buffer.from(`<svg width="250" height="250"><rect width="84" height="26" fill="#002f45"/><text x="6" y="19" font-size="15" fill="#fcf1a8" font-family="Arial">${id}</text></svg>`)
  const lienzo = await sharp({ create: { width: 250, height: 250, channels: 3, background: '#dddddd' } })
    .composite([{ input: img, gravity: 'centre' }, { input: et }]).jpeg().toBuffer()
  cells.push(lienzo)
}
await sharp({ create: { width: 1250, height: 250, channels: 3, background: '#fff' } })
  .composite(cells.map((c, i) => ({ input: c, left: i * 250, top: 0 })))
  .jpeg().toFile('crops-check.jpg')
console.log('ok')
