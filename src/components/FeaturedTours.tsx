"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { TourModal } from "./TourModal";
import { Button } from "@/components/ui/button";
import { Clock, Waves } from "lucide-react";

const FeaturedTours = () => {
  const [isSurfariModalOpen, setIsSurfariModalOpen] = useState(false);
  const [isSnorkelModalOpen, setIsSnorkelModalOpen] = useState(false);
  const [isBikeModalOpen, setIsBikeModalOpen] = useState(false);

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

  const snorkelTour = {
    title: "Paraíso Submarino",
    subtitle: "Una Aventura de Snorkel",
    mainImage: "/snorkel-1.jpg",
    thumbnails: ["/snorkel-1.jpg"],
    duration: "8 horas",
    level: "Todos los Niveles",
    group: "Acompañamiento Personalizado",
    description: "Prepárate para flotar sin esfuerzo sobre un mundo secreto y vibrante. Te llevaremos en un cómodo paseo en barco a las bahías más protegidas y cristalinas de la costa, donde un verdadero acuario natural te espera justo debajo de la superficie. Deslízate en el agua cálida y observa un caleidoscopio de peces de colores nadar a tu alrededor, admira las fascinantes formaciones de coral y mantén los ojos abiertos para ver tortugas marinas y mantarrayas. Es una experiencia mágica y segura, perfecta para familias, principiantes y cualquiera que desee maravillarse con la belleza del océano sin complicaciones.",
    logistics: [
      "Transporte Cómodo: Te recogemos y te llevamos de vuelta.",
      "Paseo en Embarcación: Disfruta de las vistas de la costa desde el mar.",
      "Equipo de Snorkel Profesional: Máscara, aletas y tubo, todo desinfectado y de alta calidad.",
      "Comida Fresca 'Deli Costeña': Un almuerzo delicioso para recargar energías.",
      "Barra Libre: Agua, bebidas hidratantes, cerveza y 'shots' para celebrar.",
      "Zona de Playa: Incluimos sillas y sombrilla para tu comodidad."
    ],
    equipment: [
      "Traje de Baño y Toalla.",
      "Protección Solar Biodegradable: Cuidemos juntos el arrecife.",
      "Cámara Acuática (Opcional): ¡No querrás olvidar estos colores!",
      "Dinero Extra: Para propinas o souvenirs."
    ]
  };

  const bikeTour = {
    title: "Aventura Costera en Bici",
    subtitle: "Senderos y Secretos",
    mainImage: "/mountain-bike.jpg",
    thumbnails: [
      "/mountain-bike.jpg",
      "/mountain-bike-2.jpg",
      "/mountain-bike-3.jpg"
    ],
    duration: "3.5 horas",
    level: "Todos los Niveles",
    group: "Grupos pequeños",
    description: "Siente la libertad de explorar la Costalegre sobre dos ruedas. Este tour es una invitación a desconectarte del ruido y conectar con la esencia de la región a un ritmo perfecto. Pedalea por senderos de tierra que serpentean junto al mar, atraviesa arroyos en la selva baja y descubre las coloridas calles de pueblos locales que pocos visitan. Nuestro guía adaptará la ruta a tu energía y tus intereses, mostrándote los mejores lugares para tomar fotos, disfrutar de una vista espectacular o incluso detenerte por un coco frío en una playa escondida.",
    logistics: [
      "Bicicleta de Montaña Lista: Perfectamente ajustada y lista para rodar.",
      "Guía Local Amistoso: No solo te guiará por el camino, sino que te contará las historias del lugar.",
      "Hidratación Constante: Agua y bebidas rehidratantes para el camino.",
      "Snacks Energéticos: Fruta y snacks para recargar baterías.",
      "Paseo en Panga (Opcional): Para la famosa 'Ruta del Faro', cruzaremos la bahía en lancha."
    ],
    equipment: [
      "Ropa Deportiva Cómoda: Ligera y transpirable.",
      "Calzado Cerrado: Tenis o calzado similar.",
      "Protección Solar: Bloqueador, gafas de sol y gorra.",
      "Cámara o Teléfono: ¡Querrás capturar las vistas!",
      "Dinero Extra: Para algún antojito local o souvenir."
    ]
  };

  const tours = [
    {
      title: "Surfari Épico",
      subtitle: "A la Caza de la Ola Perfecta",
      description: "Domina las olas del Pacífico. Excursiones a los mejores breaks para todos los niveles.",
      image: "/surfari-1.jpg",
      alt: "Surfari Épico",
      duration: "10 Horas",
      level: "Avanzado",
    },
    {
      title: "Paraíso Submarino",
      subtitle: "Una Aventura de Snorkel",
      description: "Sumérgete en aguas cristalinas y descubre un mundo de peces de colores. ¡Diversión para todos!",
      image: "/snorkel-1.jpg",
      alt: "Paraíso Submarino",
      duration: "8 horas",
      level: "Todos los Niveles",
    },
    {
      title: "Aventura Costera en Bici",
      subtitle: "Senderos y Secretos",
      description: "Explora senderos escénicos, pueblos pintorescos y playas secretas a tu propio ritmo.",
      image: "/mountain-bike.jpg",
      alt: "Aventura Costera en Bici",
      duration: "3.5 horas",
      level: "Todos los Niveles",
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
              <div key={index} className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                {/* Hero Image with Overlay and Title */}
                <div className="relative h-48 md:h-56">
                  <Image
                    src={tour.image}
                    alt={tour.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{tour.title}</h3>
                    <p className="text-cyan-400 text-sm md:text-base">{tour.subtitle}</p>
                  </div>
                </div>
                
                {/* Key Info Bar */}
                <div className="p-4 md:p-6 bg-gray-800/50">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-cyan-400" />
                      <div>
                        <p className="text-xs text-gray-400">Duración</p>
                        <p className="font-medium text-white">{tour.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Waves className="w-5 h-5 text-cyan-400" />
                      <div>
                        <p className="text-xs text-gray-400">Nivel</p>
                        <p className="font-medium text-white">{tour.level}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <p className="text-gray-300 mb-6 leading-relaxed">{tour.description}</p>
                  
                  {/* Enhanced CTA Button */}
                  {index === 0 ? (
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-orange-400 hover:text-orange-300 border border-orange-500/30 bg-gradient-to-r from-orange-500/10 to-orange-600/10 hover:from-orange-500/20 hover:to-orange-600/20 transition-all font-medium"
                      onClick={() => setIsSurfariModalOpen(true)}
                    >
                      Aprende más <span className="ml-auto">→</span>
                    </Button>
                  ) : index === 1 ? (
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-orange-400 hover:text-orange-300 border border-orange-500/30 bg-gradient-to-r from-orange-500/10 to-orange-600/10 hover:from-orange-500/20 hover:to-orange-600/20 transition-all font-medium"
                      onClick={() => setIsSnorkelModalOpen(true)}
                    >
                      Aprende más <span className="ml-auto">→</span>
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-orange-400 hover:text-orange-300 border border-orange-500/30 bg-gradient-to-r from-orange-500/10 to-orange-600/10 hover:from-orange-500/20 hover:to-orange-600/20 transition-all font-medium"
                      onClick={() => setIsBikeModalOpen(true)}
                    >
                      Aprende más <span className="ml-auto">→</span>
                    </Button>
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
        isOpen={isSnorkelModalOpen}
        onOpenChange={setIsSnorkelModalOpen}
        tour={snorkelTour}
      />
      <TourModal
        isOpen={isBikeModalOpen}
        onOpenChange={setIsBikeModalOpen}
        tour={bikeTour}
      />
    </>
  );
};

export default FeaturedTours;