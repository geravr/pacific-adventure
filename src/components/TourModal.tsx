"use client";

import * as React from "react";
import { Clock, Waves, Users, ChevronLeft, ChevronRight, MapPin, Calendar, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface TourModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  tour: {
    title: string;
    subtitle?: string;
    mainImage: string;
    thumbnails: string[];
    duration: string;
    level: string;
    group: string;
    description: string;
    logistics: string[];
    equipment: string[];
  };
}

export function TourModal({ isOpen, onOpenChange, tour }: TourModalProps) {
  const [activeTab, setActiveTab] = React.useState<'descripcion' | 'logistica' | 'equipo'>('descripcion');
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [nextImageIndex, setNextImageIndex] = React.useState(0);
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  
  const images = [tour.mainImage, ...tour.thumbnails.filter(img => img !== tour.mainImage)];
  
  React.useEffect(() => {
    if (!isOpen) return;
    
    const interval = setInterval(() => {
      const next = (currentImageIndex + 1) % images.length;
      setNextImageIndex(next);
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex(next);
        setIsTransitioning(false);
      }, 1000);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isOpen, currentImageIndex, images.length]);
  
  const nextImage = () => {
    const next = (currentImageIndex + 1) % images.length;
    setCurrentImageIndex(next);
  };
  
  const prevImage = () => {
    const prev = (currentImageIndex - 1 + images.length) % images.length;
    setCurrentImageIndex(prev);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] w-[90vw] p-0 flex flex-col rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 text-white border-none">
        <DialogTitle className="sr-only">{tour.title}</DialogTitle>
        
        {/* Hero Image con Carrusel */}
        <div className="relative w-full !h-[300px] md:h-[50vh] flex-shrink-0">
          <Image
            src={images[currentImageIndex]}
            alt={tour.title}
            fill
            className={`object-cover transition-opacity duration-1000 ease-in-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
            priority
          />
          {isTransitioning && (
            <Image
              src={images[nextImageIndex]}
              alt={tour.title}
              fill
              className="object-cover opacity-100 transition-opacity duration-1000 ease-in-out"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-70"></div>
          
          {/* Controles de Carrusel */}
          <button 
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 rounded-full transition-all"
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button 
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 rounded-full transition-all"
            aria-label="Imagen siguiente"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
          
          {/* Indicadores de Carrusel */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentImageIndex === index ? 'bg-white w-4' : 'bg-white/50'
                }`}
                aria-label={`Ver imagen ${index + 1}`}
              />
            ))}
          </div>
          
          {/* Título Superpuesto */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-1">{tour.title}</h2>
            <p className="text-xl text-cyan-400">{tour.subtitle || "A la Caza de la Ola Perfecta"}</p>
          </div>
        </div>
        
        {/* Contenido Principal */}
        <div className="p-6 md:p-8 overflow-y-auto flex-grow">
          {/* Barra de Datos Clave */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 bg-gray-800/50 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 p-1.5 bg-cyan-400/20 text-cyan-400 rounded-lg" />
              <div>
                <p className="text-xs text-gray-400">Duración</p>
                <p className="font-medium">{tour.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Waves className="w-8 h-8 p-1.5 bg-cyan-400/20 text-cyan-400 rounded-lg" />
              <div>
                <p className="text-xs text-gray-400">Nivel</p>
                <p className="font-medium">{tour.level}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 p-1.5 bg-cyan-400/20 text-cyan-400 rounded-lg" />
              <div>
                <p className="text-xs text-gray-400">Grupo</p>
                <p className="font-medium">{tour.group}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-8 h-8 p-1.5 bg-cyan-400/20 text-cyan-400 rounded-lg" />
              <div>
                <p className="text-xs text-gray-400">Ubicación</p>
                <p className="font-medium">Costalegre</p>
              </div>
            </div>
          </div>
          
          {/* Tabs de Navegación */}
          <div className="flex border-b border-gray-700 mb-6">
            <button
              onClick={() => setActiveTab('descripcion')}
              className={`px-4 py-2 font-medium transition-all ${
                activeTab === 'descripcion' 
                  ? 'text-cyan-400 border-b-2 border-cyan-400' 
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              Descripción
            </button>
            <button
              onClick={() => setActiveTab('logistica')}
              className={`px-4 py-2 font-medium transition-all ${
                activeTab === 'logistica' 
                  ? 'text-cyan-400 border-b-2 border-cyan-400' 
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              Logística
            </button>
            <button
              onClick={() => setActiveTab('equipo')}
              className={`px-4 py-2 font-medium transition-all ${
                activeTab === 'equipo' 
                  ? 'text-cyan-400 border-b-2 border-cyan-400' 
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              Equipo
            </button>
          </div>
          
          {/* Contenido de Tabs */}
          <div className="mb-8">
            {activeTab === 'descripcion' && (
              <div className="animate-fadeIn">
                <p className="text-gray-300 leading-relaxed">{tour.description}</p>
              </div>
            )}
            
            {activeTab === 'logistica' && (
              <div className="animate-fadeIn">
                <h4 className="text-lg font-semibold text-cyan-400 mb-4">LOGÍSTICA CUBIERTA</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {tour.logistics.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-300 bg-gray-800/30 p-3 rounded-lg">
                      <span className="text-green-400 mt-1 flex-shrink-0">✅</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {activeTab === 'equipo' && (
              <div className="animate-fadeIn">
                <h4 className="text-lg font-semibold text-cyan-400 mb-4">TU EQUIPO ESENCIAL</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {tour.equipment.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-300 bg-gray-800/30 p-3 rounded-lg">
                      <span className="text-orange-400 mt-1 flex-shrink-0">➡️</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
        
        {/* Footer con CTA y Fecha */}
        <DialogFooter className="p-6 md:p-8 pt-0 flex flex-col md:flex-row gap-4 items-center border-t border-gray-700 bg-gray-800/50 flex-shrink-0">
          <div className="flex items-center gap-2 text-gray-300 md:mr-auto">
            <Calendar className="w-5 h-5 text-cyan-400" />
            <span>Disponibilidad: Lunes a Domingo</span>
          </div>
          <Button className="w-full md:w-auto bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-lg font-semibold py-4 px-8 rounded-lg shadow-lg transition-all">
            ¡RESERVA TU LUGAR AHORA!
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}