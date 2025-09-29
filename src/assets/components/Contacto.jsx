import React from 'react'

const Contacto = () => {
  return (
    <section id="contacto" className="py-16 px-6 md:px-12 bg-linear-to-b from-cyan-100 to-purple-200">
        <h2 className="text-3xl font-bold text-center text-pink-700 mb-6">Contáctanos</h2>
        <form className="max-w-lg mx-auto flex flex-col gap-4">
          <input
            type="text"
            placeholder="Tu Nombre"
            className="w-full border rounded-lg p-3"
            required
          />
          <input
            type="email"
            placeholder="Tu Correo"
            className="w-full border rounded-lg p-3"
            required
          />
          <textarea
            placeholder="Mensaje"
            className="w-full border rounded-lg p-3 h-32 resize-none"
          ></textarea>
          <button className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700">
            Enviar
          </button>
        </form>
      </section>
  )
}

export default Contacto;