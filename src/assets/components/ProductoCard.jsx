export default function ProductoCard({ nombre, precio, img }) {
  return (
    <div className="shadow-fuchsia-100 shadow-2xl bg-white border-2 border-gray-400 rounded-2xl  py-2 flex flex-col items-center hover:scale-105 transition transform-gpu">
      <img
        src={img}
        alt={nombre}
        className="w-32 h-32 object-cover rounded-full border-4 border-pink-400 bg-conic/decreasing "
      />
      <h4 className="mt-4 font-semibold text-lg ">{nombre}</h4>
      <p className="text-pink-400 font-bold">{precio}</p>
      <button className="mt-3 px-4 py-2 bg-green-400 text-white rounded-full hover:bg-green-600">
        Agregar
      </button>
    </div>
  );
}
