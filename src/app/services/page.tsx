import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Compass, GraduationCap, Package } from "lucide-react";
import Hero from "@/components/Hero";

export default function Servicios() {
  const services = [
    {
      icon: Compass,
      title: "Expediciones Guiadas",
      subtitle: "La Aventura Completa",
      description: "Deja la planificación en nuestras manos y disfruta. Tours guiados a los lugares más espectaculares de la Costalegre con guías locales expertos. Seguridad y aventura garantizada.",
      link: "/tours",
      buttonText: "Ver Todos los Tours"
    },
    {
      icon: GraduationCap,
      title: "Aprende y Domina",
      subtitle: "Tus Primeros Pasos en la Aventura",
      description: "¿Quieres aprender a surfear o hacer paddleboard? Nuestros instructores certificados ofrecen lecciones personalizadas en un ambiente seguro y divertido. Construye confianza y habilidades desde el primer día.",
      link: "/contact",
      buttonText: "Descubre las Lecciones"
    },
    {
      icon: Package,
      title: "Explora a Tu Ritmo",
      subtitle: "El Mejor Equipo a Tu Disposición",
      description: "Prefieres explorar por tu cuenta? Ofrecemos el mejor equipo de la región: bicicletas, tablas y equipos de snorkel de alta gama. Recoge en nuestra base y recibe consejos de expertos.",
      link: "/contact",
      buttonText: "Ver Equipo en Renta"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Hero
        imageSrc="/servicio-hero.jpg"
        title="Tu Aventura, a Tu Manera"
        subtitle="Expediciones guiadas, lecciones para dominar un nuevo deporte o el equipo para explorar por tu cuenta. Tenemos todo lo que necesitas."
        altText="Servicios Pacific Adventures"
      />

      {/* Services Grid */}
      <section className="py-16 px-4 md:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-900 rounded-xl p-8 hover:bg-gray-800 transition-all duration-300 hover:shadow-2xl hover:scale-105 group">
                <div className="flex flex-col items-center text-center">
                  <service.icon className="w-16 h-16 text-cyan-400 mb-6 group-hover:text-cyan-300 transition-colors" />
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-cyan-400 text-lg mb-4">{service.subtitle}</p>
                  <p className="text-gray-300 leading-relaxed mb-6">{service.description}</p>
                  <Button className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/30 hover:scale-105 transition-all">
                    {service.buttonText}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}