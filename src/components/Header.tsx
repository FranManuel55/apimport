"use client";

import { motion } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { name: "Inicio", href: "#inicio" },
  { name: "Productos", href: "#productos" },
  { name: "Reseñas", href: "#resenas" },
  { name: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-secondary/10">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center transition-transform group-hover:scale-110">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-primary/40" />
                <div className="absolute w-3 h-3 rounded-full bg-secondary" />
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-secondary">AP</span>
              <span className="text-xl font-bold text-accent">Import</span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-secondary/80 hover:text-secondary font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-secondary after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#productos"
              className="flex items-center gap-2 bg-secondary text-primary px-6 py-2.5 rounded-full font-semibold hover:bg-secondary/90 transition-all hover:shadow-lg hover:shadow-secondary/20"
            >
              <ShoppingBag className="w-4 h-4" />
              Ver Productos
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-secondary"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <motion.div
          initial={false}
          animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-secondary/80 hover:text-secondary font-medium py-2"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#productos"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-secondary text-primary px-6 py-3 rounded-full font-semibold w-full"
            >
              <ShoppingBag className="w-4 h-4" />
              Ver Productos
            </a>
          </div>
        </motion.div>
      </nav>
    </header>
  );
}
