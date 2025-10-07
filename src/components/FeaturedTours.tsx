import Link from "next/link";
import Image from "next/image";

const FeaturedTours = () => {
  const tours = [
    {
      title: "Hike Coastal Trails",
      description: "Discover breathtaking views along scenic coastal paths.",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      alt: "Hike coastal trails",
    },
    {
      title: "Lake Kayaking",
      description: "Experience tranquil waters and emerald clear lakes.",
      image: "https://images.unsplash.com/photo-1572492762274-b5e4e4e64e5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      alt: "Lake kayaking",
    },
    {
      title: "Sunset Surfing",
      description: "Ride the waves as the sun sets on the horizon.",
      image: "https://images.unsplash.com/photo-1507277320069-c91865077a06?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      alt: "Sunset surfing",
    },
  ];

  return (
    <section className="bg-black text-white py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Featured Tours</h2>
        <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">Handpicked adventures for the modern explorer.</p>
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
                  Learn more <span className="ml-1">→</span>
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