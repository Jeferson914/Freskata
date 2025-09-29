import { CiStar } from "react-icons/ci";

// Usa imágenes reales o reemplaza con URLs o imports locales
const testimonials = [
  {
    name: "Santiago Franco",
    image: "images/profile_img_1.png",
    rating: 5,
    text: "Excelente servicios, muy atentos y serviciales."
  },
  {
    name: "Michael Suarez",
    image: "images/profile_img_2.png",
    rating: 4,
    text: "Todo muy limipio y ordenado"
  },
  {
    name: "tomas Siro",
    image: "images/profile_img_3.png",
    rating: 5,
    text: "Desde que llegué me atendieron super bien"
  }
];

const Testimonials = () => {
  return (
    <section className="mt-14 py-12 px-4 bg-linear-to-b from-white to-cyan-100 text-center" id="testimonios">
      <h2 className="text-3xl font-bold mb-4 text-pink-400">Que dicen nuestros cliente</h2>
      <p className="text-gray-500 mb-10 max-w-xl mx-auto">
        Escuche a las personas que confiaron en nosotros un momento de alegria.
      </p>

      <div className="flex flex-wrap justify-center gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="max-w-sm w-full border rounded-lg shadow-md p-6">
            <img
              src={testimonial.image}
              alt={`Photo of ${testimonial.name}`}
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-lg font-semibold">{testimonial.name}</h3>
            <p className="text-sm text-gray-500 mb-2">{testimonial.title}</p>

            <div className="flex justify-center text-red-500 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <CiStar className="text-amber-500"  key={i} />
              ))}
            </div>

            <p className="text-gray-600 text-sm">{testimonial.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
