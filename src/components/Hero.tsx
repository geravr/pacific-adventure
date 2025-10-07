"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center text-center px-4 overflow-hidden">
      {/* Carrusel de fondos */}
      <div className="absolute inset-0">
        {/* Slide 0: Video surf */}
        <video
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            currentIndex === 0 ? "opacity-100" : "opacity-0"
          }`}
          src="/videos/surfing.mp4"
          autoPlay
          loop
          muted
          preload="auto"
          playsInline
        />
        {/* Slide 1: Video de reef diving */}
        <video
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            currentIndex === 1 ? "opacity-100" : "opacity-0"
          }`}
          src="/videos/reef-diving.mp4"
          autoPlay
          loop
          muted
          preload="auto"
          playsInline
        />
        {/* Slide 2: Video de mountain bike */}
        <video
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            currentIndex === 2 ? "opacity-100" : "opacity-0"
          }`}
          src="/videos/mountain-bike.mp4"
          autoPlay
          loop
          muted
          preload="auto"
          playsInline
        />
      </div>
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
