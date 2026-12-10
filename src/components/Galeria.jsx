import { useState, useRef } from 'react'


export default function Galeria({ fotos, titulo, idTitulo, subtitulo }) {
  const [indice, setIndice] = useState(0)
  const inicioGesto = useRef(null)
  const cantidad = fotos.length
  const fotoActual = fotos[indice]

  function cambiarFoto(paso) {
    setIndice((actual) => (actual + paso + cantidad) % cantidad)
  }

  function iniciarGesto(evento) {
  if (evento.pointerType !== 'touch' || !evento.isPrimary) return

  inicioGesto.current = {
    id: evento.pointerId,
    x: evento.clientX,
    y: evento.clientY,
  }
}

function terminarGesto(evento) {
  const inicio = inicioGesto.current
  if (inicio?.id !== evento.pointerId) return

  inicioGesto.current = null

  const desplazamientoX = evento.clientX - inicio.x
  const desplazamientoY = evento.clientY - inicio.y

  if (
    Math.abs(desplazamientoX) < 45 ||
    Math.abs(desplazamientoX) <= Math.abs(desplazamientoY)
  ) {
    return
  }

  cambiarFoto(desplazamientoX < 0 ? 1 : -1)
}

  return (
    <section
      aria-labelledby={idTitulo}
      className="mx-auto mt-8 max-w-md rounded-3xl border border-rose-200 bg-white p-4 text-rose-900 shadow-sm sm:p-6"
    >
      <h2 id={idTitulo} className="font-portada text-2xl font-semibold sm:text-[26px]">
        {titulo}
      </h2>

      {subtitulo && <p className="mt-2 text-base text-rose-800">{subtitulo}</p>}

      <div
        className="mt-5 h-80 overflow-hidden rounded-2xl bg-rose-50 sm:h-96"
        style={{ touchAction: 'pan-y pinch-zoom' }}
        onPointerDown={iniciarGesto}
        onPointerUp={terminarGesto}
        onPointerCancel={() => {
          inicioGesto.current = null
        }}
      >
        <img
          src={fotoActual.src}
          alt={fotoActual.alt}
          className="h-full w-full object-contain"
        />
      </div>

      <p aria-live="polite" className="mt-3 text-sm tabular-nums">
        Foto {indice + 1} de {cantidad}
      </p>

      <div className="mt-4 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => cambiarFoto(-1)}
          className="rounded-full border border-rose-200 px-4 py-3 font-semibold hover:bg-rose-50"
        >
          Anterior
        </button>
        <button
          type="button"
          onClick={() => cambiarFoto(1)}
          className="rounded-full bg-rose-900 px-4 py-3 font-semibold text-white hover:bg-rose-800"
        >
          Siguiente
        </button>
      </div>
    </section>
  )
}
