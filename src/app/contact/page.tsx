"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import Hero from "@/components/Hero";

const contactSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  email: z.string().email("Correo electrónico inválido"),
  subject: z.string().min(1, "Selecciona un asunto"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function Contact() {
  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactForm) => {
    console.log(data);
    toast.success("¡Mensaje enviado! Nos pondremos en contacto pronto.");
    form.reset();
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Hero
        imageSrc="/hero-contact.jpg"
        title="Contacto: ¡Hablemos de tu Aventura!"
        subtitle="Estamos aquí para hacer realidad tus sueños de exploración en la Costalegre."
        altText="Contacto Pacific Adventures"
      />

      {/* Main Content */}
      <section className="py-16 px-4 md:px-8 bg-black">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Contact Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Ponte en Contacto
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Estamos aquí para responder tus preguntas y ayudarte a planificar
              una experiencia inolvidable. ¡No dudes en llamarnos, enviarnos un
              mensaje o visitarnos!
            </p>

            {/* Contact List */}
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Teléfonos</p>
                  <p className="text-gray-300">
                    (315) 109 4933 y (315) 100 2262
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p className="text-gray-300">info@pacificadventures.mx</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Dirección</p>
                  <p className="text-gray-300">
                    Gómez Farias #595, Barra de Navidad, Jalisco, México.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">
                    Horario de Atención
                  </p>
                  <p className="text-gray-300">
                    Lunes a Domingo: 9:00 AM - 7:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <p className="text-lg text-gray-300 mb-4">
                Síguenos la pista en nuestras redes sociales
              </p>
              <div className="flex gap-4">
                <Link
                  href="https://www.instagram.com/pacificadventures"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <Instagram className="w-6 h-6" />
                  Instagram
                </Link>
                <Link
                  href="https://www.facebook.com/pacificxadventures"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <Facebook className="w-6 h-6" />
                  Facebook
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Form and Map */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Envíanos un Mensaje
            </h2>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6 mb-8"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">
                        Nombre Completo
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Tu nombre"
                          {...field}
                          className="bg-gray-800 border-gray-600 text-white"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">
                        Correo Electrónico
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="tu@email.com"
                          {...field}
                          className="bg-gray-800 border-gray-600 text-white"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Asunto</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                            <SelectValue placeholder="Selecciona un asunto" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-gray-800 border-gray-600 text-white">
                          <SelectItem value="Información de Tours">
                            Información de Tours
                          </SelectItem>
                          <SelectItem value="Reservar Aventura">
                            Reservar Aventura
                          </SelectItem>
                          <SelectItem value="Pregunta General">
                            Pregunta General
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Mensaje</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tu mensaje..."
                          {...field}
                          className="bg-gray-800 border-gray-600 text-white"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/30 hover:scale-105 transition-all"
                >
                  Enviar Mensaje
                </Button>
              </form>
            </Form>

            {/* Map */}
            <div className="rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15069.400212128407!2d-104.705233!3d19.22357!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8424b8e201b0ebb5%3A0xd339c53c5deda20e!2sPac%C3%ADfic%20Adventures!5e0!3m2!1ses-419!2sus!4v1759907297546!5m2!1ses-419!2sus"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 md:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Preguntas Frecuentes
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem
              value="experience"
              className="bg-gray-800 rounded-lg px-6"
            >
              <AccordionTrigger className="text-white hover:text-cyan-400">
                ¿Necesito experiencia previa para los tours?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300">
                Muchos de nuestros tours, como el de Snorkel y el de Bici
                Costera, son perfectos para principiantes. Otros, como el
                Surfari, requieren un nivel más avanzado. Cada tour tiene
                especificado el nivel de experiencia en su descripción. ¡Siempre
                hay una aventura para ti!
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="cancellation"
              className="bg-gray-800 rounded-lg px-6"
            >
              <AccordionTrigger className="text-white hover:text-cyan-400">
                ¿Cuál es su política de cancelación?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300">
                Se puede cancelar con reembolso completo hasta 48 horas antes
                del tour. Dentro de las 48 horas, se ofrece un crédito para
                futuras aventuras.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="private"
              className="bg-gray-800 rounded-lg px-6"
            >
              <AccordionTrigger className="text-white hover:text-cyan-400">
                ¿Ofrecen tours privados o personalizados?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300">
                ¡Claro que sí! Nos encanta crear experiencias a la medida. Ponte
                en contacto con nosotros y cuéntanos tu idea. Estaremos felices
                de diseñar un día perfecto para ti y tu grupo.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="safety"
              className="bg-gray-800 rounded-lg px-6"
            >
              <AccordionTrigger className="text-white hover:text-cyan-400">
                ¿Qué medidas de seguridad toman?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300">
                La seguridad es nuestra máxima prioridad. Todos nuestros guías
                están certificados en primeros auxilios, el equipo se revisa
                constantemente y seguimos protocolos estrictos en cada actividad
                para garantizar tu bienestar.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </div>
  );
}
