"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { Menu, Calendar } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";

const Navbar = ({ sticky = true }: { sticky?: boolean }) => {
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useIsMobile();
  const pathname = usePathname();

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

  const isActive = (path: string) => pathname === path;

  return (
    <nav className={`${sticky ? "fixed" : "absolute"} top-0 w-full z-50 px-4 md:px-8 py-3 md:py-4 transition-all duration-300 ${sticky && scrolled ? "bg-black/80 text-white shadow-lg backdrop-blur-sm" : "bg-transparent text-white"}`}>
      <div className="max-w-6xl mx-auto w-full flex justify-between items-center">
      <Link href="/">
        <div className="flex items-center gap-2">
          <Image
            src={sticky && scrolled ? "/logo-perfil-pacific-adventures.png" : "/logo-pacific-adventures.png"}
            alt="Pacific Adventures"
            width={sticky && scrolled ? 50 : 160}
            height={sticky && scrolled ? 50 : 48}
            className="object-contain transition-all duration-300"
          />
          {isMobile && scrolled && (
            <span className="flex flex-col">
              <span className="text-white text-2xl font-semibold -mb-2 uppercase">Pacific</span>
              <span className="text-red-500 text-2xl font-semibold uppercase">Adventures</span>
            </span>
          )}
        </div>
      </Link>
      <div className="hidden md:flex space-x-8 items-center">
        <Link href="/" className={`${isActive("/") ? "text-orange-500 border-b-2 border-orange-500" : "hover:text-orange-500 hover:border-b-2 hover:border-orange-500"} transition-all font-semibold text-lg pb-1`}>Inicio</Link>
        <Link href="/services" className={`${isActive("/services") ? "text-orange-500 border-b-2 border-orange-500" : "hover:text-orange-500 hover:border-b-2 hover:border-orange-500"} transition-all font-semibold text-lg pb-1`}>Servicios</Link>
        <Link href="/about" className={`${isActive("/about") ? "text-orange-500 border-b-2 border-orange-500" : "hover:text-orange-500 hover:border-b-2 hover:border-orange-500"} transition-all font-semibold text-lg pb-1`}>Sobre Nosotros</Link>
        <Link href="/contact" className={`${isActive("/contact") ? "text-orange-500 border-b-2 border-orange-500" : "hover:text-orange-500 hover:border-b-2 hover:border-orange-500"} transition-all font-semibold text-lg pb-1`}>Contacto</Link>
      </div>
      <Button asChild className="hidden md:inline-flex bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 ml-4 md:ml-0 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/30 hover:scale-105 transition-all">
        <Link href="/book" className="flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Reserva Ahora
        </Link>
      </Button>
      {/* Menú móvil */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <button aria-label="Abrir menú" className={`flex justify-center items-center rounded bg-white/10 text-white hover:bg-white/20 size-[48px] p-0`}>
              <Menu className="w-9 h-9" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-black/90 text-white">
            <SheetHeader>
              <SheetTitle>Menú</SheetTitle>
              <SheetDescription>Explora el sitio</SheetDescription>
            </SheetHeader>
            <div className="mt-4 flex flex-col space-y-4">
              <SheetClose asChild>
                <Link href="/" className={`${isActive("/") ? "text-orange-500" : "text-lg hover:text-orange-500"} transition-colors`}>Inicio</Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/services" className={`${isActive("/services") ? "text-orange-500" : "text-lg hover:text-orange-500"} transition-colors`}>Servicios</Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/about" className={`${isActive("/about") ? "text-orange-500" : "text-lg hover:text-orange-500"} transition-colors`}>Sobre Nosotros</Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/contact" className={`${isActive("/contact") ? "text-orange-500" : "text-lg hover:text-orange-500"} transition-colors`}>Contacto</Link>
              </SheetClose>
              <Button asChild className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 w-full mt-2 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/30 hover:scale-105 transition-all">
                <Link href="/book" className="flex items-center gap-2 justify-center">
                  <Calendar className="w-5 h-5" />
                  Reserva Ahora
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
      </div>
    </nav>
  );
};

export default Navbar;