import { evento } from '../data/evento.js'

const mensaje = [
  '¡Hola, Agus! Quiero confirmar mi asistencia al cumple de Josefina 🎠',
  'Mi nombre es ___ y vamos ___ personas.',
].join('\n')

const enlaceWhatsApp =
  `https://wa.me/${evento.whatsappAgustina}?text=${encodeURIComponent(mensaje)}`

const fechaLimite = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
}).format(new Date(evento.confirmarHasta))

export default function Confirmacion() {
  return (
    <section
      aria-labelledby="titulo-confirmacion"
      className="mx-auto mt-8 max-w-md rounded-3xl border border-rose-200 bg-white px-6 py-8 text-rose-900 shadow-sm"
    >
      <h2 id="titulo-confirmacion" className="font-portada text-2xl font-semibold sm:text-[28px]">
        Confirmá tu asistencia
      </h2>

      <p className="mx-auto mt-3 max-w-xs text-base leading-relaxed text-rose-800">
        Me encantaría que vengas a compartir conmigo la alegría de mi primer
        añito. ¡Te espero para celebrar juntos!
      </p>

      <a
        href={enlaceWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex rounded-full bg-rose-900 px-6 py-3 font-semibold text-white hover:bg-rose-800"
      >
        Confirmar con Agustina
      </a>

      <p className="mt-3 text-base text-rose-800">
        Confirmá hasta el{' '}
        <time dateTime={evento.confirmarHasta} className="font-semibold">
          {fechaLimite}
        </time>.
      </p>
    </section>
  )
}
