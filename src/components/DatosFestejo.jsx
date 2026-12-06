import { evento } from '../data/evento.js'

const inicio = new Date(evento.inicio)
const zonaHoraria = { timeZone: evento.zonaHoraria }

const diaSemana = new Intl.DateTimeFormat('es-AR', {
  ...zonaHoraria,
  weekday: 'long',
}).format(inicio)

const fecha = new Intl.DateTimeFormat('es-AR', {
  ...zonaHoraria,
  day: 'numeric',
  month: 'long',
}).format(inicio)

const anio = new Intl.DateTimeFormat('es-AR', {
  ...zonaHoraria,
  year: 'numeric',
}).format(inicio)

const hora = new Intl.DateTimeFormat('es-AR', {
  ...zonaHoraria,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
}).format(inicio)

export default function DatosFestejo() {
  return (
    <section
      aria-labelledby="titulo-festejo"
      className="mx-auto mt-10 max-w-md rounded-3xl border border-rose-200 bg-white px-6 py-8 text-rose-900 shadow-sm"
    >
      <h2 id="titulo-festejo" className="font-portada text-2xl font-semibold">
        Cuándo y dónde
      </h2>

      <time dateTime={evento.inicio} className="mt-4 block">
        <span className="block text-sm first-letter:uppercase">{diaSemana}</span>

        <span className="mt-1 block text-[28px] font-semibold leading-tight sm:text-3xl">
          {fecha}
        </span>

        <span className="mt-2 block text-xl font-semibold">
          {hora} h <span className="text-sm font-normal">· {anio}</span>
        </span>
      </time>

      <div className="mt-6 border-t border-rose-100 pt-6">
        <p className="text-lg font-semibold">{evento.lugar}</p>
        <p className="mt-1 text-rose-700">{evento.barrio}</p>

        <a
          href={evento.mapaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex rounded-full bg-rose-900 px-5 py-3 font-semibold text-white hover:bg-rose-800"
        >
          Cómo llegar
        </a>
      </div>
    </section>
  )
}
