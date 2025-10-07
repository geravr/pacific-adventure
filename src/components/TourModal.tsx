"use client";

import * as React from "react";
import { Clock, Waves, Users } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface TourModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  tour: {
    title: string;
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
  const [mainImage, setMainImage] = React.useState(tour.mainImage);

  const handleThumbnailClick = (image: string) => {
    setMainImage(image);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] w-[90vw] p-0 overflow-hidden rounded-lg bg-gray-900 text-white border-none">
        <DialogTitle className="sr-only">{tour.title}</DialogTitle>
        <div className="flex flex-col md:flex-row h-full">
          {/* Columna Izquierda: Galería de Imágenes */}
          <div className="w-full md:w-2/5 h-[40vh] md:h-full bg-black relative overflow-hidden">
            <Image
              src={mainImage}
              alt={tour.title}
              fill
              className="object-cover"
              priority
            />
            {/* Thumbnails apilados verticalmente */}
            <div className="absolute md:left-2 top-1/2 -translate-y-1/2 w-16 md:w-20 flex flex-col gap-2 overflow-y-auto max-h-[60%] pb-2 md:pb-0">
              {tour.thumbnails.map((thumb, index) => (
                <button
                  key={index}
                  onClick={() => handleThumbnailClick(thumb)}
                  className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-md overflow-hidden border-2 transition-all ${
                    mainImage === thumb ? "border-cyan-400" : "border-gray-700 hover:border-gray-600"
                  }`}
                >
                  <Image
                    src={thumb}
                    alt={`${tour.title} thumbnail ${index + 1}`}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Columna Derecha: Información */}
          <div className="w-full md:w-3/5 p-8 flex flex-col h-full overflow-hidden">
            <div className="flex-1 overflow-y-auto pr-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">{tour.title}</h2>
              <h3 className="text-xl text-cyan-400 mb-6">A la Caza de la Ola Perfecta</h3>

              {/* Barra de Íconos de Datos Clave */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <span>{tour.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Waves className="w-5 h-5 text-cyan-400" />
                  <span>Nivel: {tour.level}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-5 h-5 text-cyan-400" />
                  <span>{tour.group}</span>
                </div>
              </div>

              {/* Descripción General */}
              <p className="text-gray-300 mb-8 leading-relaxed">{tour.description}</p>

              {/* Sección Logística Cubierta */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-cyan-400 mb-4">LOGÍSTICA CUBIERTA</h4>
                <ul className="space-y-2">
                  {tour.logistics.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-300">
                      <span className="text-green-400 mt-1">✅</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sección Tu Equipo Esencial */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-cyan-400 mb-4">TU EQUIPO ESENCIAL</h4>
                <ul className="space-y-2">
                  {tour.equipment.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-300">
                      <span className="text-orange-400 mt-1">➡️</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer fijo con CTA */}
            <div className="mt-4 border-t border-gray-800 p-4 shrink-0">
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg font-semibold py-4 rounded-md">
                ¡RESERVA TU LUGAR AHORA!
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}