"use client";

import { motion } from "framer-motion";
import { Star, MapPin, Quote } from "lucide-react";

const reviews = [
  {
    name: "María García",
    location: "Mendoza Centro",
    rating: 5,
    text: "Increíble variedad de productos. Compré varios artículos para el hogar y todos son de excelente calidad. El envío fue super rápido. ¡Recomendadisimo!",
    date: "Hace 2 semanas",
  },
  {
    name: "Carlos Rodríguez",
    location: "Godoy Cruz",
    rating: 5,
    text: "La mejor importadora de Mendoza sin dudas. Los precios son muy competitivos y la atención es de primera. Ya hice varias compras y siempre todo perfecto.",
    date: "Hace 1 mes",
  },
  {
    name: "Ana Martínez",
    location: "Las Heras",
    rating: 5,
    text: "Descubrí APImport hace unos meses y desde entonces no paro de comprar. Productos únicos que no vas a encontrar en otro lugar. ¡Gracias por traerlos!",
    date: "Hace 3 semanas",
  },
  {
    name: "Diego López",
    location: "Maipú",
    rating: 5,
    text: "Compré tecnología y cosméticos. Todo llegó en perfecto estado y antes de lo esperado. El WhatsApp siempre responde rápido. 100% recomendado.",
    date: "Hace 1 semana",
  },
];

export default function SocialProof() {
  return (
    <section id="resenas" className="py-20 bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border-2 border-primary rounded-full" />
        <div className="absolute bottom-10 right-10 w-60 h-60 border-2 border-primary rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-32 h-32 border-2 border-primary rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <MapPin className="w-4 h-4" />
            Reseñas verificadas en Google Maps
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6">
            Lo que dicen nuestros <span className="text-white">clientes</span>
          </h2>
          
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-primary text-lg font-semibold">5.0</span>
            <span className="text-primary/70">(127 reseñas)</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-primary/10 backdrop-blur-sm rounded-2xl p-8 relative group hover:bg-primary/15 transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-secondary font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-primary font-bold text-lg">{review.name}</h4>
                  <div className="flex items-center gap-2 text-primary/60 text-sm">
                    <MapPin className="w-3 h-3" />
                    {review.location}
                  </div>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-primary/90 leading-relaxed mb-4">
                &ldquo;{review.text}&rdquo;
              </p>

              <span className="text-primary/50 text-sm">{review.date}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://www.google.com/maps/place/APImport"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-secondary px-6 py-3 rounded-full font-semibold hover:bg-white transition-colors"
          >
            Ver todas las reseñas en Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  );
}
