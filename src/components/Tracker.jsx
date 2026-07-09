import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Sticker from './Sticker.jsx'
import Button from './Button.jsx'
import { buscarPieza } from '../services/api.js'
import { ESTADOS } from '../data/piezas.mock.js'

function Timeline({ pieza }) {
  const reduce = useReducedMotion()
  const indiceActual = ESTADOS.indexOf(pieza.estadoActual)
  return (
    <ol className="grid gap-0" aria-label={`Estado de la pieza ${pieza.codigo}`}>
      {ESTADOS.map((estado, i) => {
        const alcanzado = i <= indiceActual
        const registro = pieza.historial.find((h) => h.estado === estado)
        return (
          <motion.li
            key={estado}
            initial={reduce ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="grid grid-cols-[auto_1fr] gap-x-4"
          >
            <div className="grid justify-items-center">
              <span
                aria-hidden="true"
                className={`w-5 h-5 rounded-full border-2 border-navy-700 ${
                  alcanzado ? 'bg-orange-500' : 'bg-clay-200'
                } ${i === indiceActual ? 'ring-4 ring-orange-200' : ''}`}
              />
              {i < ESTADOS.length - 1 && (
                <span aria-hidden="true" className={`w-0.5 flex-1 min-h-8 ${i < indiceActual ? 'bg-orange-500' : 'bg-clay-300'}`} />
              )}
            </div>
            <div className="pb-6">
              <p className={`font-bold leading-tight ${alcanzado ? 'text-navy-700' : 'text-clay-500'}`}>
                {estado}
                {i === indiceActual && <span className="sr-only"> (estado actual)</span>}
              </p>
              {registro && <p className="text-xs text-navy-500 tabular-nums">{registro.fecha}</p>}
            </div>
          </motion.li>
        )
      })}
    </ol>
  )
}

/* Buscador + timeline del Taza-Tracker. `codigoInicial` permite el deep-link
   /rastrea/HCH-001 — la URL que llevarán los QR de las etiquetas térmicas. */
export default function Tracker({ codigoInicial = '' }) {
  const [codigo, setCodigo] = useState(codigoInicial)
  const [pieza, setPieza] = useState(null)
  const [estado, setEstado] = useState('inicio') // inicio | buscando | ok | error

  async function buscar(valor) {
    if (!valor.trim()) return
    setEstado('buscando')
    try {
      setPieza(await buscarPieza(valor))
      setEstado('ok')
    } catch {
      setPieza(null)
      setEstado('error')
    }
  }

  useEffect(() => {
    if (codigoInicial) buscar(codigoInicial)
  }, [codigoInicial])

  return (
    <div className="rounded-xl border-2 border-navy-700 bg-paper p-6 md:p-8 shadow-[4px_4px_0_#002f45] grid gap-5 content-start">
      <h2 className="text-2xl font-bold text-balance">¿Cómo va tu obra en el horno?</h2>
      <form onSubmit={(e) => { e.preventDefault(); buscar(codigo) }} className="flex flex-wrap gap-3">
        <label htmlFor="codigo" className="sr-only">Código de rastreo de tu pieza</label>
        <input
          id="codigo"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          placeholder="HCH-001"
          autoComplete="off"
          className="flex-1 min-w-40 rounded-xl border-2 border-navy-700 bg-white px-4 py-3 font-bold tracking-widest uppercase placeholder:text-clay-400 placeholder:font-normal"
        />
        <Button type="submit" disabled={estado === 'buscando'}>
          {estado === 'buscando' ? 'Buscando…' : 'Rastrear'}
        </Button>
      </form>

      <div aria-live="polite">
        {estado === 'inicio' && (
          <p className="text-sm text-navy-500">
            El código está en la etiqueta que te dimos al dejar tu pieza.
            Prueba con <button type="button" onClick={() => setCodigo('HCH-001')} className="font-bold underline cursor-pointer">HCH-001</button> para ver un ejemplo.
          </p>
        )}
        {estado === 'error' && (
          <div className="grid gap-2 justify-items-start">
            <Sticker tone="orange" className="text-xs">ups, esa no la encontramos</Sticker>
            <p className="text-sm text-navy-500">
              Revisa el código de tu etiqueta (formato HCH-000). Si el problema sigue,
              escríbenos por WhatsApp y lo resolvemos con un café.
            </p>
          </div>
        )}
        {estado === 'ok' && pieza && (
          <div className="grid gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-clay-300 pb-3">
              <p className="font-bold">{pieza.tipo}</p>
              <p className="text-sm text-navy-500">de {pieza.artista} · {pieza.codigo}</p>
            </div>
            <Timeline pieza={pieza} />
            {pieza.estadoActual === 'Lista para retirar' && (
              <p className="text-sm font-semibold text-success">
                ¡Tu obra te espera! Ven a recogerla y celebra con un café de la casa.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
