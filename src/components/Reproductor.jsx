import { useState } from 'react'
import pista from '../assets/musica-josefina.mp3'

export default function Reproductor({ audioRef, onControlManual }) {
  const [sonando, setSonando] = useState(false)

  async function alternarMusica() {
    const audio = audioRef.current
    if (!audio) return

    onControlManual()

    if (!audio.paused) {
      audio.pause()
      return
    }

    try {
      await audio.play()
    } catch (error) {
      console.error('No se pudo reproducir la música:', error)
    }
  }

  return (
    <section className="mx-auto mt-8 w-full max-w-lg">
      <audio
        ref={audioRef}
        src={pista}
        autoPlay
        onPlay={() => setSonando(true)}
        onPause={() => setSonando(false)}
        onEnded={() => setSonando(false)}
      />

      <button
        type="button"
        onClick={alternarMusica}
        aria-label={sonando ? 'Pausar música' : 'Reproducir música'}
        className="fixed right-4 top-4 z-50 grid h-12 w-12 place-items-center rounded-full border border-amber-200 bg-amber-50 text-rose-900 shadow-md hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-800"
      >
        {sonando ? (
          <span aria-hidden="true" className="h-3.5 w-3 border-x-[3px] border-current" />
        ) : (
          <span
            aria-hidden="true"
            className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-current"
          />
        )}
      </button>
    </section>
  )
}
