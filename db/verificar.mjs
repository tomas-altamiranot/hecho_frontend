/* Ejecuta schema.sql + seed.sql en un Postgres real embebido (PGlite) y corre
   las consultas clave del negocio. Uso: `node db/verificar.mjs`.
   Sirve para validar cambios del esquema sin tener un servidor Postgres. */
import { PGlite } from '@electric-sql/pglite'
import { readFile } from 'node:fs/promises'

const db = new PGlite()
await db.exec(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'))
await db.exec(await readFile(new URL('./seed.sql', import.meta.url), 'utf8'))
console.log('✓ schema + seed ejecutados sin errores\n')

const consultas = [
  ['Timeline público de HCH-002 (el endpoint del tracker)', `
    SELECT e.estado, e.registrado_en::date AS fecha
    FROM piezas p JOIN piezas_estados e ON e.pieza_id = p.id
    WHERE p.codigo = 'HCH-002' ORDER BY e.registrado_en`],
  ['Estado actual de cada pieza (vista v_seguimiento)', `
    SELECT codigo, artista, estado_actual FROM v_seguimiento ORDER BY codigo`],
  ['Historial de Elena: sus reservas y sus piezas con un JOIN', `
    SELECT c.nombre, r.fecha, r.tipo, p.codigo
    FROM clientes c
    LEFT JOIN reservas r ON r.cliente_id = c.id
    LEFT JOIN piezas  p ON p.cliente_id = c.id
    WHERE c.telefono = '+593995654561'`],
]

for (const [titulo, sql] of consultas) {
  console.log('—', titulo)
  console.table((await db.query(sql)).rows)
}

// La base de datos como guardiana: estos INSERT deben FALLAR.
const invalidos = [
  ['sesión libre sin material', `INSERT INTO reservas (cliente_id, fecha, hora_inicio, num_personas, tipo) VALUES (1,'2026-08-01','10:00',2,'sesion_libre')`],
  ['taller guiado con 2 personas (mínimo 4)', `INSERT INTO reservas (cliente_id, fecha, hora_inicio, num_personas, tipo, taller) VALUES (1,'2026-08-01','10:00',2,'sesion_guiada','velas')`],
  ['código de pieza mal formado', `INSERT INTO piezas (codigo, cliente_id, tipo) VALUES ('TAZA-1', 1, 'x')`],
  ['teléfono de cliente duplicado', `INSERT INTO clientes (nombre, telefono) VALUES ('Otra Elena', '+593995654561')`],
]
console.log('— Reglas de negocio que la DB rechaza sola:')
for (const [caso, sql] of invalidos) {
  try {
    await db.query(sql)
    console.log(`  ✗ PELIGRO: "${caso}" fue aceptado y no debía`)
  } catch (e) {
    console.log(`  ✓ rechazado: ${caso}`)
  }
}
