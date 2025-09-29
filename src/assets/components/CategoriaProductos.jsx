// src/components/CategoriaProductos.jsx
import ProductoCard from "./ProductoCard";

export default function CategoriaProductos({ titulo, productos }) {
  return (
    <div className="mb-12">
      <h3 className="text-2xl font-semibold text-amber-400 mb-6">{titulo}</h3>
      <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory overflow-visible no-scrollbar p-3">
        {productos.map((p) => (
          <div key={p.id} className="w-1/3 snap-center shrink-0">
            <ProductoCard {...p} />
          </div>
        ))}
      </div>
    </div>
  );
}
