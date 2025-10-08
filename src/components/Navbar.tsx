"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const Navbar = ({ sticky = false }: { sticky?: boolean }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!sticky) {
      setScrolled(false);
      return;
    }
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sticky]);

  return (
    <nav className={`${sticky ? "fixed" : "absolute"} top-0 w-full z-50 px-8 py-4 flex justify-between items-center transition-all duration-300 ${sticky && scrolled ? "bg-black/80 text-white shadow-lg backdrop-blur-sm" : "bg-transparent text-white"}`}>
      <Link href="/">
        <Image
          src={sticky && scrolled ? "/logo-perfil-pacific-adventures.png" : "/logo-pacific-adventures.png"}
          alt="Pacific Adventures"
          width={sticky && scrolled ? 50 : 160}
          height={sticky && scrolled ? 50 : 48}
          className="object-contain transition-all duration-300"
        />
      </Link>
      <div className="hidden md:flex space-x-8 items-center">
        <Link href="/" className="hover:text-orange-500 transition-colors">Inicio</Link>
        <Link href="/tours" className="hover:text-orange-500 transition-colors">Tours</Link>
        <Link href="/about" className="hover:text-orange-500 transition-colors">Sobre Nosotros</Link>
        <Link href="/contact" className="hover:text-orange-500 transition-colors">Contacto</Link>
      </div>
      <Button asChild className="bg-orange-500 hover:bg-orange-600 ml-4 md:ml-0 text-white">
        <Link href="/book">Reserva Ahora</Link>
      </Button>
    </nav>
  );
};

export default Navbar;