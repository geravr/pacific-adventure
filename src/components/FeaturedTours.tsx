"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { TourModal } from "./TourModal";
import { Button } from "@/components/ui/button";

const FeaturedTours = () => {
  const [isSurfariModalOpen, setIsSurfariModalOpen] = useState(false);
  const [isDivingModalOpen, setIsDivingModalOpen] = useState(false);

  const surfariTour = {
    title: "Surfari Épico",
    subtitle: "A la Caza de la Ola Perfecta",
    mainImage: "/surfari-1.jpg",
    thumbnails: [
      "/surfari-1.jpg",
      "/surfari-2.jpg",
      "/surfari-3.jpg"
    ],
    duration: "10 Horas",
    level: "Avanzado",
    group: "Reducido",
    description: "Esto no es una simple lección de surf; es una odisea de un día completo dedicada a encontrar las mejores y más legendarias olas de la Costalegre. Nuestros guías locales expertos, verdaderos conocedores del litoral, te llevarán a point breaks secretos y playas solitarias que no aparecen en los mapas. Usamos nuestro conocimiento de las mareas, el viento y el oleaje para asegurarnos de que estés en el lugar correcto en el momento perfecto. Prepárate para una jornada intensa de surf, exploración y pura adrenalina.",
    logistics: [
      "Transporte 4x4: Acceso a playas remotas y terrenos difíciles.",
      "Guía Experto: Un surfista local que conoce cada rincón de la costa.",
      "Hidratación y Energía: Agua, bebidas rehidratantes y snacks para mantenerte activo todo el día.",
      "Embarcación de Apoyo: En condiciones específicas, usamos una panga para llegar a breaks lejanos.",
      "Recompensa Final: Cerveza fría para celebrar las olas del día."
    ],
    equipment: [
      "Tu Tabla de Surf: Trae tu tabla favorita, la que mejor conoces.",
      "Ropa Extra y Toalla: Para estar cómodo después de la sesión.",
      "Protección Solar: Bloqueador de alta resistencia al agua.",
      "Dinero Extra: Para comida en restaurantes locales y souvenirs."
    ]
  };

  const divingTour = {
    title: "Inmersión Abisal",
    subtitle: "Secretos del Pacífico",
    mainImage: "/reef-diving-1.jpg",
    thumbnails: ["/reef-diving-1.jpg"],
    duration: "4 horas",
    level: "Certificación Open Water o superior",
    group: "Máximo 4 personas",
    description: "Sumérgete en un ecosistema vibrante donde el silencio solo es interrumpido por tu propia respiración. Esta no es una inmersión turística cualquiera; es una expedición guiada a los jardines de coral menos explorados, cuevas submarinas y paredes rocosas que son el hogar de una biodiversidad asombrosa. Nuestros maestros de buceo te llevarán a sus sitios favoritos, garantizando una experiencia segura, íntima y reveladora. Prepárate para flotar junto a tortugas marinas, explorar grietas llenas de langostas y maravillarte con la infinita paleta de colores de la vida marina.",
    logistics: [
      "Transporte Marítimo: Embarcación rápida y cómoda para llegar a los puntos de buceo.",
      "Maestro de Buceo Certificado: Guía experto en la topografía y fauna local.",
      "Equipo Completo: Tanques, regulador, chaleco BCD, máscara y aletas (puedes traer el tuyo).",
      "Hidratación y Snacks: Agua, fruta y snacks ligeros a bordo.",
      "Seguro de Buceo: Cobertura de seguridad incluida para todos los participantes."
    ],
    equipment: [
      "Certificación de Buceo: Imprescindible presentar tu credencial (física o digital).",
      "Traje de Baño y Toalla.",
      "Protección Solar Biodegradable: Para proteger tu piel y nuestros arrecifes.",
      "Cámara Submarina (Opcional): Para capturar los recuerdos."
    ]
  };

  const tours = [
    {
      title: "Surfari Épico",
      description: "Domina las olas del Pacífico. Excursiones a los mejores breaks para todos los niveles.",
      image: "/surfari-1.jpg",
      alt: "Surfari Épico",
    },
    {
      title: "Inmersión Abisal",
      description: "Explora el universo submarino del Pacífico. Arrecifes, cuevas y vida marina espectacular.",
      image: "/reef-diving-1.jpg",
      alt: "Inmersión Abisal",
    },
    {
      title: "Surf al Atardecer",
      description: "Surfea las olas mientras el sol se pone en el horizonte.",
      image: "/surfari-3.jpg",
      alt: "Surf al atardecer",
    },
  ];

  return (
    <>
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
                  {index === 0 ? (
                    <Button
                      variant="ghost"
                      className="text-orange-500 hover:text-orange-400 font-medium inline-flex items-center w-full justify-start"
                      onClick={() => setIsSurfariModalOpen(true)}
                    >
                      Aprende más <span className="ml-1">→</span>
                    </Button>
                  ) : index === 1 ? (
                    <Button
                      variant="ghost"
                      className="text-orange-500 hover:text-orange-400 font-medium inline-flex items-center w-full justify-start"
                      onClick={() => setIsDivingModalOpen(true)}
                    >
                      Aprende más <span className="ml-1">→</span>
                    </Button>
                  ) : (
                    <Link 
                      href="#" 
                      className="text-orange-500 hover:text-orange-400 font-medium inline-flex items-center"
                      aria-label={`Aprende más sobre ${tour.title}`}
                    >
                      Aprende más <span className="ml-1">→</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <TourModal
        isOpen={isSurfariModalOpen}
        onOpenChange={setIsSurfariModalOpen}
        tour={surfariTour}
      />
      <TourModal
        isOpen={isDivingModalOpen}
        onOpenChange={setIsDivingModalOpen}
        tour={divingTour}
      />
    </>
  );
};

export default FeaturedTours;