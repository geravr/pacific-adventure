import Image from "next/image";

interface HeroProps {
  imageSrc: string;
  title: string;
  subtitle: string;
  altText?: string;
}

export default function Hero({ imageSrc, title, subtitle, altText }: HeroProps) {
  return (
    <section className="relative h-screen overflow-hidden">
      <Image
        src={imageSrc}
        alt={altText || title}
        fill
        className="object-cover"
        priority
      />
      {/* Gradiente de sombreado en la parte superior que se desvanece hasta la mitad */}
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-black/30 via-black/10 to-transparent z-5" />
      {/* Gradiente inferior para mejorar contraste con el contenido */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-5" />
      <div className="absolute bottom-20 md:bottom-24 z-10 text-white w-full px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight tracking-tight">
            {title}
          </h1>
          <p className="text-lg md:text-xl text-white/90 drop-shadow">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}