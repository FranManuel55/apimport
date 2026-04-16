"use client";

import { motion } from "framer-motion";
import { MessageCircle, TrendingUp, Shield, Truck } from "lucide-react";

const benefits = [
  { icon: TrendingUp, text: "Últimas tendencias internacionales" },
  { icon: Shield, text: "Calidad garantizada" },
  { icon: Truck, text: "Envíos a todo el país" },
];

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary/5" />
      
      <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Productos importados de calidad
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-accent leading-tight mb-6">
              Los mejores productos del mundo,
              <span className="text-secondary"> directo a tu puerta</span>
            </h1>
            
            <p className="text-lg text-secondary/70 mb-8 max-w-xl mx-auto lg:mx-0">
              Descubrí nuestra exclusiva selección de productos importados. Calidad internacional, precios accesibles y atención personalizada en cada compra.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <motion.a
                href="https://wa.me/5492616543116?text=Hola!%20Quiero%20conocer%20sus%20productos"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 bg-secondary text-primary px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-secondary/30 hover:shadow-2xl hover:shadow-secondary/40 transition-all"
              >
                <MessageCircle className="w-6 h-6" />
                Escribinos por WhatsApp
              </motion.a>
              
              <motion.a
                href="#productos"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 border-2 border-secondary text-secondary px-8 py-4 rounded-full font-bold text-lg hover:bg-secondary hover:text-primary transition-all"
              >
                Ver Catálogo
              </motion.a>
            </div>

            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2 text-secondary/70"
                >
                  <benefit.icon className="w-5 h-5 text-secondary" />
                  <span className="text-sm font-medium">{benefit.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-secondary/20 rounded-3xl rotate-6" />
              <div className="absolute inset-0 bg-secondary/10 rounded-3xl -rotate-3" />
              <div className="relative bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-3xl p-8 aspect-square flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-secondary to-secondary/60 flex items-center justify-center animate-float">
                  <div className="w-36 h-36 rounded-full bg-primary/10 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary">🌍</div>
                      <div className="text-primary font-bold mt-2">LOGO</div>
                      <div className="text-xs text-primary/70">Placeholder</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#productos" className="text-secondary/50 hover:text-secondary transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  );
}
