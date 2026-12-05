import { evento } from '../data/evento.js'

export default function Vestimenta() {
  return (
    <section
      aria-labelledby="titulo-vestimenta"
      className="mx-auto mt-8 max-w-md rounded-3xl border border-amber-200 bg-amber-50 px-6 py-8 text-rose-900"
    >
      <h2 id="titulo-vestimenta" className="text-sm font-semibold uppercase tracking-widest">
        Dress code
      </h2>
      <p className="mt-3 font-serif text-3xl">{evento.vestimenta}</p>
    </section>
  )
}
