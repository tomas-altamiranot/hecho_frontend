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
  ['Agenda pública (lo que servirá GET /api/eventos)', `
    SELECT nombre, categoria, fecha_hora::date AS fecha, precio_por_persona
    FROM eventos WHERE publicado ORDER BY fecha_hora`],
  ['Historial de Elena: sus reservas con un JOIN', `
    SELECT c.nombre, r.fecha, r.tipo, r.estado
    FROM clientes c
    LEFT JOIN reservas r ON r.cliente_id = c.id
    WHERE c.telefono = '+593995654561'`],
  ['Reservas ligadas a talleres de la agenda', `
    SELECT r.fecha, r.num_personas, e.nombre AS taller
    FROM reservas r JOIN eventos e ON e.id = r.evento_id`],
]

for (const [titulo, sql] of consultas) {
  console.log('—', titulo)
  console.table((await db.query(sql)).rows)
}

// La base de datos como guardiana: estos INSERT deben FALLAR.
const invalidos = [
  ['sesión libre sin material', `INSERT INTO reservas (cliente_id, fecha, hora_inicio, num_personas, tipo) VALUES (1,'2026-08-01','10:00',2,'sesion_libre')`],
  ['taller guiado con 2 personas (mínimo 4)', `INSERT INTO reservas (cliente_id, fecha, hora_inicio, num_personas, tipo, taller) VALUES (1,'2026-08-01','10:00',2,'sesion_guiada','velas')`],
  ['webhook de Tally repetido (tally_event_id duplicado)', `INSERT INTO reservas (cliente_id, fecha, hora_inicio, num_personas, tipo, material, tally_event_id) VALUES (1,'2026-08-01','10:00',2,'sesion_libre','madera','evt-demo-001')`],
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
