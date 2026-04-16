"use client";

import { Instagram, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-accent text-primary py-16">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-primary/40" />
                </div>
              </div>
              <div>
                <span className="text-xl font-bold text-primary">AP</span>
                <span className="text-xl font-bold text-primary/70">Import</span>
              </div>
            </div>
            <p className="text-primary/60 text-sm leading-relaxed mb-6">
              Tu bazar de confianza para productos importados de calidad. 
              Seleccionamos las mejores marcas internacionales para vos.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/apimport.ar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Navegación</h4>
            <ul className="space-y-3">
              <li>
                <a href="#inicio" className="text-primary/60 hover:text-primary transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#productos" className="text-primary/60 hover:text-primary transition-colors">
                  Productos
                </a>
              </li>
              <li>
                <a href="#resenas" className="text-primary/60 hover:text-primary transition-colors">
                  Reseñas
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-primary/60 hover:text-primary transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Categorías</h4>
            <ul className="space-y-3">
              <li>
                <span className="text-primary/60">Hogar</span>
              </li>
              <li>
                <span className="text-primary/60">Tecnología</span>
              </li>
              <li>
                <span className="text-primary/60">Cosmética</span>
              </li>
              <li>
                <span className="text-primary/60">Fashion</span>
              </li>
              <li>
                <span className="text-primary/60">Deportes</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary/60 flex-shrink-0 mt-0.5" />
                <span className="text-primary/60 text-sm">Mendoza, Argentina</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary/60 flex-shrink-0 mt-0.5" />
                <a href="https://wa.me/5492616543116" className="text-primary/60 text-sm hover:text-primary transition-colors">
                  +54 9 2616 54-3116
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-primary/40 text-sm">
            © {currentYear} APImport. Todos los derechos reservados.
          </p>
          <p className="text-primary/40 text-sm">
            Hecho con ❤️ en Mendoza
          </p>
        </div>
      </div>
    </footer>
  );
}
