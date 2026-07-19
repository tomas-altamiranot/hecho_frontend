/* Consolida fotos crudas (WhatsApp, Drive, Instagram) en assets web optimizados,
   según la Guía de Desarrollo y Arquitectura (§3 Gestión de Activos Visuales):
   - convierte a WebP y mantiene cada archivo bajo 200 KB
   - recorta al centro en proporción 1:1 (grilla, 800×800) o 16:9 (banners, máx 1920)
   - limpia metadatos EXIF/GPS (sharp los descarta al no pedir withMetadata)
   - renombra secuencialmente y registra la procedencia en un manifiesto
   - deduplica por hash de contenido (los volcados de WhatsApp/Drive se repiten)

   Uso:
     node scripts/consolidar-fotos.mjs --entrada <dir> [<dir>…] [opciones]

   Opciones:
     --salida <dir>   destino (default: public/assets/images)
     --ratio 1x1|16x9 proporción de recorte (default: 1x1)
     --desde <n>      continuar numeración desde n (default: sigue el manifiesto)
     --dry            solo mostrar qué haría, sin escribir nada
*/
import sharp from 'sharp'
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, writeFile, stat } from 'node:fs/promises'
import path from 'node:path'

const RATIOS = {
  '1x1':  { ancho: 800,  alto: 800,  sufijo: '1x1' },
  '16x9': { ancho: 1920, alto: 1080, sufijo: '16x9' },
}
const PESO_MAXIMO = 200 * 1024
const EXTENSIONES = /\.(jpe?g|png)$/i

// ---------- argumentos ----------
const args = process.argv.slice(2)
const leerOpcion = (nombre) => {
  const i = args.indexOf(nombre)
  return i === -1 ? null : args[i + 1]
}
const entradas = []
for (let i = args.indexOf('--entrada') + 1; i > 0 && i < args.length && !args[i].startsWith('--'); i++) {
  entradas.push(args[i])
}
if (entradas.length === 0) {
  console.error('Falta --entrada <dir>. Ver el encabezado del archivo para el uso completo.')
  process.exit(1)
}
const salida = leerOpcion('--salida') ?? 'public/assets/images'
const ratio = RATIOS[leerOpcion('--ratio') ?? '1x1']
if (!ratio) {
  console.error('--ratio debe ser 1x1 o 16x9')
  process.exit(1)
}
const dry = args.includes('--dry')

// ---------- manifiesto (procedencia + numeración persistente entre lotes) ----------
const rutaManifiesto = path.join(salida, 'manifest.json')
let manifiesto = { siguiente: 1, fotos: {} }
try {
  manifiesto = JSON.parse(await readFile(rutaManifiesto, 'utf8'))
} catch { /* primer lote: no existe todavía */ }
const desde = leerOpcion('--desde')
if (desde) manifiesto.siguiente = Number(desde)

// La misma foto puede existir en 1x1 (grilla) y 16x9 (banner): el duplicado
// se detecta por contenido DENTRO de cada proporción, no globalmente.
const hashesConocidos = new Set(Object.values(manifiesto.fotos).map((f) => `${f.hash}:${f.ratio}`))

// ---------- barrido recursivo ----------
async function barrer(dir) {
  const encontradas = []
  for (const entrada of await readdir(dir, { withFileTypes: true })) {
    const ruta = path.join(dir, entrada.name)
    if (entrada.isDirectory()) encontradas.push(...(await barrer(ruta)))
    else if (EXTENSIONES.test(entrada.name)) encontradas.push(ruta)
  }
  return encontradas
}

const archivos = []
for (const dir of entradas) archivos.push(...(await barrer(dir)))
archivos.sort() // orden estable → numeración reproducible
console.log(`${archivos.length} fotos encontradas en ${entradas.length} carpeta(s) · ratio ${ratio.sufijo} · destino ${salida}\n`)

// ---------- proceso ----------
if (!dry) await mkdir(salida, { recursive: true })
let procesadas = 0
let duplicadas = 0

for (const archivo of archivos) {
  const contenido = await readFile(archivo)
  const hash = createHash('sha1').update(contenido).digest('hex')
  if (hashesConocidos.has(`${hash}:${ratio.sufijo}`)) {
    duplicadas++
    console.log(`≡ duplicada, se omite: ${archivo}`)
    continue
  }

  const numero = String(manifiesto.siguiente).padStart(3, '0')
  const nombre = `hecho-${numero}-${ratio.sufijo}.webp`

  if (dry) {
    console.log(`· ${archivo} → ${nombre}`)
  } else {
    // .rotate() sin argumentos aplica la orientación EXIF antes de descartarla:
    // sin esto, las fotos de móvil quedan acostadas.
    const base = sharp(contenido).rotate().resize({
      width: ratio.ancho,
      height: ratio.alto,
      fit: 'cover',          // recorte centrado a la proporción exacta
      position: 'attention', // sharp prioriza la región con más detalle
      withoutEnlargement: false,
    })
    let calidad = 80
    let webp = await base.webp({ quality: calidad }).toBuffer()
    while (webp.length > PESO_MAXIMO && calidad > 45) {
      calidad -= 6
      webp = await base.webp({ quality: calidad }).toBuffer()
    }
    await writeFile(path.join(salida, nombre), webp)
    console.log(`✓ ${nombre} · ${(webp.length / 1024).toFixed(0)} KB (q${calidad}) ← ${path.basename(archivo)}`)
  }

  manifiesto.fotos[nombre] = { original: archivo, hash, ratio: ratio.sufijo }
  hashesConocidos.add(`${hash}:${ratio.sufijo}`)
  manifiesto.siguiente++
  procesadas++
}

if (!dry) {
  await writeFile(rutaManifiesto, JSON.stringify(manifiesto, null, 2))
}
console.log(`\n${procesadas} procesadas · ${duplicadas} duplicadas omitidas${dry ? ' · (dry run: nada se escribió)' : ''}`)
