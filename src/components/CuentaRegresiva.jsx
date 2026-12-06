import { useEffect, useState } from 'react'
import { evento } from '../data/evento.js'

const inicioMs = Date.parse(evento.inicio)

function calcularSegundosRestantes() {
  const diferenciaMs = inicioMs - Date.now()
  return Math.max(0, Math.ceil(diferenciaMs / 1000))
}

export default function CuentaRegresiva() {
  const [restantes, setRestantes] = useState(calcularSegundosRestantes)

  useEffect(() => {
    const intervalo = window.setInterval(() => {
      const segundos = calcularSegundosRestantes()
      setRestantes(segundos)

      if (segundos === 0) {
        window.clearInterval(intervalo)
      }
    }, 1000)

    return () => window.clearInterval(intervalo)
  }, [])

  const unidades = [
    { etiqueta: 'Días', valor: Math.floor(restantes / 86400) },
    { etiqueta: 'Horas', valor: Math.floor(restantes / 3600) % 24 },
    { etiqueta: 'Minutos', valor: Math.floor(restantes / 60) % 60 },
    { etiqueta: 'Segundos', valor: restantes % 60 },
  ]

  return (
    <section
      aria-labelledby="titulo-cuenta-regresiva"
      className="mx-auto mt-8 max-w-md rounded-3xl bg-rose-100 px-4 py-6 text-rose-900"
    >
      <h2 id="titulo-cuenta-regresiva" className="font-portada text-2xl font-semibold">
        Falta poquito
      </h2>

      {restantes === 0 ? (
        <p className="mt-4 text-xl font-semibold">¡Llegó el gran día!</p>
      ) : (
        <dl className="mt-5 grid grid-cols-4 gap-1 sm:gap-3">
          {unidades.map(({ etiqueta, valor }) => (
            <div key={etiqueta} className="rounded-xl bg-white px-1 py-3">
              <dt className="text-xs">{etiqueta}</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
                {String(valor).padStart(2, '0')}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
