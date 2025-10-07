import Link from "next/link";
import Image from "next/image";

const FeaturedTours = () => {
  const tours = [
    {
      title: "Senderismo en Senderos Costeros",
      description: "Descubre vistas impresionantes a lo largo de senderos costeros escénicos.",
      image: "https://static.photos/landscape/2",
      alt: "Senderismo en senderos costeros",
    },
    {
      title: "Kayak en Lagos",
      description: "Experimenta aguas tranquilas y lagos de color esmeralda cristalinos.",
      image: "https://static.photos/water/1",
      alt: "Kayak en lagos",
    },
    {
      title: "Surf al Atardecer",
      description: "Surfea las olas mientras el sol se pone en el horizonte.",
      image: "https://static.photos/ocean/1",
      alt: "Surf al atardecer",
    },
  ];

  return (
    <section className="bg-black text-white py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Tours Destacados</h2>
        <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">Aventuras seleccionadas para el explorador moderno.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {tours.map((tour, index) => (
            <div key={index} className="bg-gray-900 rounded-lg overflow-hidden">
              <Image
                src={tour.image}
                alt={tour.alt}
                width={400}
                height={250}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-semibold mb-2">{tour.title}</h3>
                <p className="text-gray-300 mb-4">{tour.description}</p>
                <Link href="#" className="text-orange-500 hover:text-orange-400 font-medium inline-flex items-center">
                  Aprende más <span className="ml-1">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTours;