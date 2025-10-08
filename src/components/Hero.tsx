"use client";

import VideoCarouselBackground from "./ui/VideoCarouselBackground";

const Hero = () => {
  // La lógica de videos y estado de carga se movió al componente VideoCarouselBackground

  return (
    <section className="relative h-screen flex items-center justify-center text-center px-4 overflow-hidden">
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
      {/* Overlay uniforme para el resto de la sección */}
      <div className="absolute inset-0 bg-black/10 z-5" />
      <div className="relative z-10 text-white max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Tu Próxima Aventura en la Naturaleza Te Espera
        </h1>
        <p className="text-lg md:text-2xl">
          Déjanos guiarte a través de los destinos más impresionantes del
          Pacífico.
        </p>
      </div>
    </section>
  );
};

export default Hero;
