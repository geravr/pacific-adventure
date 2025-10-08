import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart, Compass } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="https://static.photos/nature/1920x1080/143"
          alt="Equipo de Pacific Adventures"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-20 md:bottom-24 z-10 text-white w-full px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight tracking-tight">
              Nuestra Aventura: Conoce al Equipo de Pacific Adventures
            </h1>
            <p className="text-lg md:text-xl text-white/90 drop-shadow">
              La historia detrás de nuestra pasión por la naturaleza de la Costalegre.
            </p>
          </div>
        </div>
      </section>

      {/* Nuestra Historia */}
      <section className="py-16 px-4 md:px-8 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">
            Nacimos del Océano y la Montaña
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Pacific Adventures no nació en una oficina, sino en las olas de la mañana, en los senderos polvorientos de la sierra y en las conversaciones alrededor de una fogata en la playa. Somos un grupo de amigos, surfistas, ciclistas y exploradores que crecimos recorriendo cada rincón de la Costalegre.
            <br /><br />
            Lo que comenzó como una pasión personal se convirtió en una misión: compartir la belleza secreta de nuestro hogar de una manera que lo honre y lo proteja. Fundamos Pacific Adventures con la convicción de que la mejor aventura es aquella que se vive con respeto, guiada por quienes conocen la tierra y el mar como la palma de su mano. No solo te llevamos a lugares; te compartimos un pedazo de nuestra vida.
          </p>
        </div>
      </section>

      {/* Nuestra Filosofía */}
      <section className="py-16 px-4 md:px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Nuestra Filosofía
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 p-8 rounded-xl text-center">
              <Heart className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-4 text-white">Misión</h3>
              <p className="text-gray-300 leading-relaxed">
                Somos una Agencia comprometida con la naturaleza, llevando conciencia a la sociedad por medio de nuestros servicios.
              </p>
            </div>
            <div className="bg-gray-800 p-8 rounded-xl text-center">
              <Compass className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-4 text-white">Visión</h3>
              <p className="text-gray-300 leading-relaxed">
                Ser portadores de buenas acciones en cada espacio de la naturaleza al que visitamos, sembrando en nuestros clientes una conciencia de cuidado a nuestro planeta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conoce al Equipo */}
      <section className="py-16 px-4 md:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Los Rostros de la Aventura
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Perfil Daniel Kosonoy */}
            <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg">
              <div className="relative h-64">
                <Image
                  src="https://static.photos/nature/640x480/144"
                  alt="Daniel Kosonoy"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Daniel Kosonoy</h3>
                <p className="text-cyan-400 mb-4">Fundador y Guía Principal de Surf</p>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Nacido y criado en la costa de Melaque, Daniel Kosonoy ha surfeado estas olas desde que tiene memoria. Con más de 15 años de experiencia, su mayor pasión es encontrar la ola perfecta y compartir la emoción del surf con seguridad y respeto por el mar.
                </p>
                <blockquote className="text-orange-400 italic">
                  "El océano nos da todo. Mi trabajo es simplemente presentárselos formalmente."
                </blockquote>
              </div>
            </div>

            {/* Perfil Guía */}
            <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg">
              <div className="relative h-64">
                <Image
                  src="https://static.photos/nature/640x480/145"
                  alt="Guía Experta"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Ana Rivera</h3>
                <p className="text-cyan-400 mb-4">Guía Experta en Ciclismo y Snorkel</p>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Biológa marina de formación y ciclista de montaña por pasión, Ana conoce la flora y fauna de la región como nadie. Su energía contagiosa y su profundo conocimiento del ecosistema hacen de cada tour una lección de naturaleza divertida y fascinante.
                </p>
                <blockquote className="text-orange-400 italic">
                  "Cada sendero y cada arrecife tiene una historia que contar. Solo hay que saber escuchar."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 md:px-8 bg-gradient-to-r from-orange-500 to-orange-600 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Ahora que nos conoces, la aventura te espera.
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8">
            Permítenos guiarte en una experiencia que recordarás para siempre.
          </p>
          <Button asChild className="bg-white text-orange-600 hover:bg-gray-100 text-lg font-semibold py-4 px-8 rounded-lg shadow-lg transition-all">
            <Link href="/tours">Explora Nuestros Tours</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}