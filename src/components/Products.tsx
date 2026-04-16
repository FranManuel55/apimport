"use client";

import { motion } from "framer-motion";
import { Instagram, ExternalLink } from "lucide-react";

const products = [
  {
    id: 1,
    title: "Productos de Hogar",
    description: "Artículos exclusivos para decorar y organizar tu hogar",
    placeholder: "bg-gradient-to-br from-blue-100 to-blue-200",
    badge: "Nuevo",
  },
  {
    id: 2,
    title: "Tecnología",
    description: "Gadgets y accesorios tecnológicos de última generación",
    placeholder: "bg-gradient-to-br from-purple-100 to-purple-200",
    badge: "Popular",
  },
  {
    id: 3,
    title: "Cosmética",
    description: "Maquillaje y cuidado personal de marcas internacionales",
    placeholder: "bg-gradient-to-br from-pink-100 to-pink-200",
    badge: null,
  },
  {
    id: 4,
    title: "Fashion",
    description: "Accesorios de moda y tendencias actuales",
    placeholder: "bg-gradient-to-br from-green-100 to-green-200",
    badge: "Trending",
  },
  {
    id: 5,
    title: "Deportes",
    description: "Equipamiento deportivo y fitness profesional",
    placeholder: "bg-gradient-to-br from-orange-100 to-orange-200",
    badge: null,
  },
  {
    id: 6,
    title: "Bebés",
    description: "Productos premium para el cuidado del bebé",
    placeholder: "bg-gradient-to-br from-yellow-100 to-yellow-200",
    badge: "Nuevo",
  },
];

export default function Products() {
  return (
    <section id="productos" className="py-20 bg-primary relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Nuestra Selección
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-accent mt-4 mb-6">
            Productos que te van a <span className="text-secondary">encantar</span>
          </h2>
          <p className="text-secondary/70 max-w-2xl mx-auto text-lg">
            Cada producto es seleccionado cuidadosamente para garantizar calidad, diseño y satisfacción total.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className={`aspect-[4/3] ${product.placeholder} flex items-center justify-center relative`}>
                <div className="text-center p-6">
                  <div className="w-20 h-20 mx-auto bg-white/50 rounded-2xl flex items-center justify-center mb-4">
                    <span className="text-3xl">📦</span>
                  </div>
                  <p className="text-secondary/60 text-sm">Imagen del producto</p>
                  <p className="text-secondary/40 text-xs">de Instagram</p>
                </div>
                
                {product.badge && (
                  <span className="absolute top-4 right-4 bg-secondary text-primary text-xs font-bold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}

                <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-accent mb-2 group-hover:text-secondary transition-colors">
                  {product.title}
                </h3>
                <p className="text-secondary/60 text-sm mb-4">
                  {product.description}
                </p>
                <a
                  href="https://www.instagram.com/apimport.ar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-secondary font-semibold text-sm group/link"
                >
                  Ver más en Instagram
                  <ExternalLink className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="https://www.instagram.com/apimport.ar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            <Instagram className="w-6 h-6" />
            Seguinos en Instagram para ver todas las novedades
          </a>
        </motion.div>
      </div>
    </section>
  );
}
