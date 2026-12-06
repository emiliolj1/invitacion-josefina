import { evento } from '../data/evento.js'
import ilustracionVestimenta from '../assets/vestimenta-elegante-sport.png'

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
      <img
        src={ilustracionVestimenta}
        alt="Ejemplos de elegante sport con blazer y pantalón o vestido midi y zapatos bajos"
        width={1536}
        height={1024}
        loading="lazy"
        className="mx-auto mt-4 h-auto w-40 sm:w-48"
      />
    </section>
  )
}
