import { useRef, useState } from 'react'
import portada from './assets/Portada.jpeg'
import Reproductor from './components/Reproductor.jsx'
import DatosFestejo from './components/DatosFestejo.jsx'
import CuentaRegresiva from './components/CuentaRegresiva.jsx'
import Vestimenta from './components/Vestimenta.jsx'
import Galeria from './components/Galeria.jsx'
import Confirmacion from './components/Confirmacion.jsx'
import FooterContacto from './components/FooterContacto.jsx'
import { fotosGaleria, fotosConMama } from './data/fotosGaleria.js'

export default function App() {
  const [abierta, setAbierta] = useState(false)
  const audioRef = useRef(null)
  const usoControlMusica = useRef(false)

  function abrirInvitacion() {
    setAbierta(true)

    const audio = audioRef.current

    if (audio?.paused && !usoControlMusica.current) {
      audio.play().catch((error) => {
        console.debug('El inicio de la música requiere otro toque.', error)
      })
    }
  }

  return (
    <>
      <main className="min-h-screen bg-rose-50 px-5 py-10 text-center">
        <p className="text-lg text-rose-700">¡Cumplo un añito!</p>
        <h1 className="mt-2 font-portada text-5xl text-rose-900 sm:text-7xl">
          Josefina
        </h1>

        <div className="relative mx-auto mt-6 w-full max-w-sm overflow-hidden rounded-3xl shadow-lg">
          <img
            src={portada}
            alt="Josefina sonríe frente a la decoración de carrusel"
            aria-hidden={!abierta}
            className="block h-auto w-full"
          />

          <div
            aria-hidden="true"
            className={`absolute inset-y-0 left-0 w-1/2 bg-rose-200 transition-transform duration-700 motion-reduce:transition-none ${abierta ? '-translate-x-full' : ''}`}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-y-0 right-0 w-1/2 bg-rose-200 transition-transform duration-700 motion-reduce:transition-none ${abierta ? 'translate-x-full' : ''}`}
          />

          {!abierta && (
            <div className="absolute inset-0 grid place-items-center">
              <button
                type="button"
                onClick={abrirInvitacion}
                className="rounded-full border border-amber-300 bg-amber-50 px-6 py-3 font-semibold text-rose-900 shadow-md hover:bg-white"
              >
                Abrir invitación
              </button>
            </div>
          )}
        </div>
        {abierta && (
          <>
            <section
              aria-label="Mensaje de bienvenida"
              className="mx-auto mt-8 max-w-md px-5 text-center leading-relaxed text-rose-900"
            >
              <p>
                Un año de risas, de primeros pasos y de amor infinito. Josefina
                cumple 1 año y queremos que seas parte de este día tan especial.
              </p>

              <p className="mt-4">
                365 días de tenerte, 365 días de amarte.{' '}
                <strong className="mt-1 block font-portada text-xl font-semibold">
                  ¡Feliz 1er cumple, Josefina!
                </strong>
              </p>
            </section>

            <DatosFestejo />
            <CuentaRegresiva />
            <Vestimenta />

            <Galeria
              fotos={fotosGaleria}
              titulo="Un año de Josefina"
              idTitulo="titulo-galeria"
            />

            <Galeria
              fotos={fotosConMama}
              titulo="Mi persona favorita"
              subtitulo="Mi mamá, Agustina"
              idTitulo="titulo-persona-favorita"
            />

            <Confirmacion />
          </>
        )}
        <Reproductor
          audioRef={audioRef}
          onControlManual={() => {
            usoControlMusica.current = true
          }}
        />
      </main>
      
      {abierta && <FooterContacto />}
    </>
  )
}
