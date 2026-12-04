import portada from './assets/Portada.jpeg'
import Reproductor from './components/Reproductor.jsx'
import './App.css'


export default function App() {
  return (
    <main className="min-h-screen bg-rose-50 px-5 py-10 text-center">
      <p className="text-lg text-rose-700">¡Cumplo un añito!</p>

      <h1 className="mt-2 font-serif text-5xl text-rose-900 sm:text-7xl">
        Josefina
      </h1>

      <img
        src={portada}
        alt="Josefina sonríe frente a la decoración de carrusel"
        className="mx-auto mt-6 w-full max-w-sm rounded-3xl shadow-lg"
      />
      <Reproductor />
    </main>
  )
}
