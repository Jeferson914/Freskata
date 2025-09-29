      import React from 'react'
import Navbar from './Navbar';

const Hero = () => {
    return (
        
       <section className= "min-h-screen bg-cover bg-center flex items-center w-full overflow-hidden mb-6"
         style={{backgroundImage: 
         "url('/helados-fondo.jpg')"}} id="Header">
    
            <Navbar />

        <div className=" text-center 
        mx-auto py-4 px-6  lg:px-32 text-white">
         <h1  className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg ">DULCES MOMENTOS </h1>
         <p   className='mt-4  text-2xl md:text-2xl font-extralight text-shadow-teal-200-500-200 shadow-2xl  texto-especial'>Helados hecho con amor, bebidas refrescantes y mucho más.</p>
                
                <div className=" mt-16">
                <a href="#Productos" className="mt-6 px-6 py-3  bg-pink-400 text-white rounded-full shadow hover:bg-pink-500 hover:transition-transform duration-300 ">Productos</a>
                </div>

            </div>
        </section>

    )
}

export default Hero;