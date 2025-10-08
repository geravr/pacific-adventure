import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Compass, GraduationCap, Package } from "lucide-react";
import Hero from "@/components/Hero";

export default function Servicios() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Hero
        imageSrc="/servicio-hero.jpg"
        title="Tu Aventura, a Tu Manera"
        subtitle="Expediciones guiadas, lecciones para dominar un nuevo deporte o el equipo para explorar por tu cuenta. Tenemos todo lo que necesitas."
        altText="Servicios Pacific Adventures"
      />

      {/* Sección 1: TOURS GUIADOS */}
      <section className="py-16 px-4 md:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <Compass className="w-12 h-12 text-cyan-400" />
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Expediciones Guiadas: La Aventura Completa
                </h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Deja la planificación en nuestras manos expertas y dedícate solo a disfrutar. Nuestros tours guiados son experiencias inmersivas diseñadas para llevarte a los lugares más espectaculares y secretos de la Costalegre. Con guías locales que conocen cada ola, sendero y arrecife, te garantizamos seguridad, conocimiento y una aventura que superará tus expectativas. Desde la adrenalina del surf hasta la exploración de paraísos submarinos, cada tour es una historia esperando ser vivida.
              </p>
              <Button asChild className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/30 hover:scale-105 transition-all">
                <Link href="/tours">Ver Todos los Tours</Link>
              </Button>
            </div>
            <div className="relative">
              <Carousel className="w-full max-w-md mx-auto">
                <CarouselContent>
                  <CarouselItem>
                    <Image
                      src="/surfari-1.jpg"
                      alt="Surfari Tour"
                      width={640}
                      height={360}
                      className="rounded-lg object-cover"
                    />
                  </CarouselItem>
                  <CarouselItem>
                    <Image
                      src="/snorkel-1.jpg"
                      alt="Snorkel Tour"
                      width={640}
                      height={360}
                      className="rounded-lg object-cover"
                    />
                  </CarouselItem>
                  <CarouselItem>
                    <Image
                      src="/mountain-bike.jpg"
                      alt="Mountain Bike Tour"
                      width={640}
                      height={360}
                      className="rounded-lg object-cover"
                    />
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 2: LECCIONES */}
      <section className="py-16 px-4 md:px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 flex justify-center">
              <GraduationCap className="w-32 h-32 text-cyan-400" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                Aprende y Domina: Tus Primeros Pasos en la Aventura
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                ¿Siempre has querido surfear esa ola o deslizarte sobre el agua en un paddleboard? Nuestros instructores certificados están aquí para ayudarte. Ofrecemos lecciones personalizadas en un ambiente seguro, divertido y de apoyo. Nos enfocamos en construir tu confianza y darte las habilidades técnicas para que disfrutes del deporte desde el primer día. No importa tu edad o nivel, la mejor aventura es aprender algo nuevo.
              </p>
              <Button asChild className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/30 hover:scale-105 transition-all">
                <Link href="/contact">Descubre las Lecciones</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 3: RENTAS */}
      <section className="py-16 px-4 md:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                Explora a Tu Ritmo: El Mejor Equipo a Tu Disposición
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Si prefieres la libertad de crear tu propia aventura, te ofrecemos el mejor equipo de la región. Todas nuestras bicicletas, tablas y equipos de snorkel son de marcas de alta gama y reciben mantenimiento constante para garantizar tu seguridad y rendimiento. Recoge tu equipo en nuestra base, recibe consejos de nuestros expertos sobre los mejores lugares para explorar por tu cuenta y lánzate a la aventura. La libertad te espera.
              </p>
              <Button asChild className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/30 hover:scale-105 transition-all">
                <Link href="/contact">Ver Equipo en Renta</Link>
              </Button>
            </div>
            <div className="flex justify-center">
              <Package className="w-32 h-32 text-cyan-400" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}