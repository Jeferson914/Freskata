// src/components/Productos.jsx
import { clasicos, frutosSecos, frutas } from "../../data/dataProductos";
import CategoriaProductos from "./CategoriaProductos";

export default function Productos() {
  return (
    <section id="productos" className="py-16 px-6 md:px-12 bg-linear-to-b from-pink-50 to-yellow-100">
      <h2 className="text-3xl font-bold text-center text-red-500 mb-10">
        SABORES
      </h2>

      <CategoriaProductos titulo="Clásicos" productos={clasicos} />
      <CategoriaProductos titulo="Frutos Secos" productos={frutosSecos} />
      <CategoriaProductos titulo="Frutas" productos={frutas} />
    </section>
  );
}
