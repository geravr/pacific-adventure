import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center text-center px-4">
      <Image
        src="/hero-home.png"
        alt="Hero image of surfing adventure"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative z-10 text-white max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Your Next Adventure in Nature Awaits
        </h1>
        <p className="text-lg md:text-2xl">Let us guide you through the Pacific&apos;s most stunning destinations.</p>
      </div>
    </section>
  );
};

export default Hero;