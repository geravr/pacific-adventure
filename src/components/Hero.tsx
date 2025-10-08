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
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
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