import { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react"; 



export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);


  const links = [
  { href: "#productos", label: "Productos"},
  { href: "#nosotros", label: "Sobre Nosotros"},
  { href: "#testimonios", label: "Testimonios" },

];

return (
  
    <nav className= " absolute top-0 left-0 w-full z-50">

      <div className="max-w-7xl mx-auto  px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <a href="#">
          <img  src="/logo.png" alt="logo" className="w-28 md:w-32"/>
        </a>

        {/* Links en desktop */}
        <ul className="hidden md:flex gap-8 m-4 text-lg font-medium ">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-pink-600 hover:text-pink-400 ">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Carrito + Menu hamburguesa */}
         <div className="flex items-center gap-4">
          <button className="relative">
            <ShoppingCart size={26} />
            
              <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs font-bold rounded-full px-2">
                2
              </span>
          
          </button>

          {/* Botón menú mobile */}
          <button className="md:hidden " onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28}  />}
          </button>
        </div>
      </div>

      {/* Menú Mobile */}
      {isOpen && (
        <div className="md:hidden bg-fuchsia-700 text-white px-6 py-4 space-y-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block hover:text-pink-500"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
