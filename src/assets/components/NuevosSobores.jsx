import React from 'react'

const NuevosSobores = () => {
      const NuevosSabores = [
    { id: 4, nombre: "Mango Tropical", precio: "$9.500", descripcion: "El sabor tropical del mango te transporta a una playa paradisíaca. Es dulce y jugoso, perfecto para aquellos que buscan algo diferente", img: "/images/helado-mango.jpg" },
    { id: 5, nombre: "Maracuyá", precio: "$10.000", descripcion: "También conocido como fruta de la pasión, el maracuyá es un sabor intenso y ácido que te hará sentir como si estuvieras en el trópico.", img: "/images/helado-maracuya.webp" },
    { id: 6, nombre: "Lichi", precio: "$9.800", descripcion: "El lichi es una fruta exótica originaria de Asia. Su sabor es dulce y floral, con un toque de acidez que lo hace perfecto para el verano", img: "/images/helado-lichi.jpeg" },
  ]
  return (
    
    <section id="nuevos-sabores" className="py-16 px-6 md:px-12  bg-linear-to-b from-yellow-100 "
     >
        <h2 className="text-3xl font-bold text-center text-blue-400 mb-10">
           Explora nuevos sabores !
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 ">
          {NuevosSabores.map((n) => (
            <div
              key={n.id}
              className="border-2 shadow-amber-100 border-gray-300 bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center hover:scale-105 transition"
            >
              <img
                src={n.img}
                alt={n.nombre}
                className="w-36 h-36 object-cover rounded-full border-4 border-green-300"
              />
              <h3 className="mt-4 font-semibold text-lg text-gray-700">
                {n.nombre}
              </h3>
              <p className='mt-3 font-light text-gray-600'>{n.descripcion}</p>
              <p className="mt-2 text-pink-400 font-bold">{n.precio}</p>
              <button className="mt-3 px-4 py-2 bg-green-400 text-white rounded-full hover:bg-green-500 ">
                Probar
              </button>
            </div>
          ))}
        </div>
      </section>
    
  )
}


export default NuevosSobores;