import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center text-center px-4">
      <Image
        src="/hero-home.png"
        alt="Imagen hero de aventura de surf"
        fill
        className="object-cover"
        priority
      />
      {/* Gradiente de sombreado en la parte superior que se desvanece hasta la mitad */}
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-black/50 via-black/10 to-transparent z-5" />
      {/* Overlay uniforme para el resto de la sección */}
      <div className="absolute inset-0 bg-black/10 z-5" />
      <div className="relative z-10 text-white max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Tu Próxima Aventura en la Naturaleza Te Espera
        </h1>
        <p className="text-lg md:text-2xl">Déjanos guiarte a través de los destinos más impresionantes del Pacífico.</p>
      </div>
    </section>
  );
};

export default Hero;