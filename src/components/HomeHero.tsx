"use client";

import VideoCarouselBackground from "./ui/VideoCarouselBackground";
import Link from "next/link";

const Hero = () => {
  // La lógica de videos y estado de carga se movió al componente VideoCarouselBackground

  const scrollToTours = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('tours');
    if (element) {
      const offset = 80; // Offset to account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Fondo de video con imagen de espera */}
      <VideoCarouselBackground
        videos={[
          { src: "/videos/surfing.mp4" },
          { src: "/videos/reef-diving.mp4" },
          { src: "/videos/mountain-bike.mp4" },
        ]}
        placeholderImageSrc="/hero-home.jpg"
      />
      {/* Gradiente de sombreado en la parte superior que se desvanece hasta la mitad */}
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-black/30 via-black/10 to-transparent z-5" />
      {/* Gradiente inferior para mejorar contraste con el contenido */}
      <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-black/40 via-black/10 to-transparent z-5" />
      {/* Overlay uniforme para el resto de la sección */}
      <div className="absolute inset-0 bg-black/10 z-5" />
      {/* Contenedor principal glass con ancho máximo centrado y padding lateral */}
      <div className="absolute bottom-20 md:bottom-24 z-10 text-white w-full px-4 md:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Etiqueta superior */}
          <div className="mb-4 flex justify-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm backdrop-blur-md ring-1 ring-white/20">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
              Explora el Pacífico Mexicano
            </span>
          </div>

          <div className="max-w-2xl mx-auto rounded-2xl bg-black/30 backdrop-blur-md ring-1 ring-white/10 p-4 md:p-6">
            <h1 className="text-left text-2xl md:text-3xl font-bold mb-3 leading-tight tracking-tight">
              Tu próxima aventura en la naturaleza <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300">Te Espera</span>
            </h1>
            <p className="max-w-xl text-left text-sm md:text-lg text-white/90 drop-shadow">
              Déjanos guiarte a través de los destinos más impresionantes de la costalegre.
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-row items-center justify-start gap-2">
              <Link
                href="#tours"
                onClick={scrollToTours}
                className="inline-flex items-center gap-2 rounded-full bg-white/90 text-black px-4 py-2.5 font-medium shadow-lg backdrop-blur-md hover:bg-white transition"
              >
                Ver Tours
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-medium border border-white/50 text-white/90 bg-white/5 backdrop-blur-md hover:bg-white/10 transition"
              >
                Contáctanos
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/80">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-bounce"><path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span className="text-xs">Desplázate</span>
      </div>
    </section>
  );
};

export default Hero;