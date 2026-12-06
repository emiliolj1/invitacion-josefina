import { FaInstagram, FaWhatsapp } from 'react-icons/fa'

const contacto = {
  nombre: 'Emilio Luna Jandar',
  whatsapp: '5493816615785',
  instagramUrl: 'https://www.instagram.com/emiliolj_/',
}

const mensaje = '¡Hola! Vi la invitación de Josefina y me gustaría consultar por una para mi evento.'
const enlace = `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`
const claseEnlace ='inline-flex h-12 w-12 items-center justify-center rounded-full border border-rose-300 bg-white text-rose-900 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700'

export default function FooterContacto() {
  return (
    <footer className="border-t border-rose-200 bg-rose-100 px-5 py-8 text-center text-rose-900">
      <h2 className="font-portada text-xl font-semibold sm:text-2xl">
        ¿Querés una invitación como esta?
      </h2>

      <p className="mt-2 text-sm">
        Diseño y desarrollo por <strong className="font-semibold">{contacto.nombre}</strong>
      </p>
      <p className="mt-2 text-sm">Escribime por el medio que prefieras</p>

      <div className="mt-4 flex justify-center gap-3">
        {contacto.whatsapp && (
          <a
            href={enlace}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribirme por WhatsApp"
            className={claseEnlace}
          >
            <FaWhatsapp size={22} aria-hidden="true" />
          </a>
        )}

        {contacto.instagramUrl && (
          <a
            href={contacto.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactarme por Instagram"
            className={claseEnlace}
          >
            <FaInstagram size={22} aria-hidden="true" />
          </a>
        )}
      </div>
    </footer>
  )
}
