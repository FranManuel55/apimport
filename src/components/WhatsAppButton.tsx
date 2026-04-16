"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const phoneNumber = "5492616543116";
  const message = encodeURIComponent("Hola! Quiero conocer sus productos");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: isVisible ? 1 : 0, opacity: isVisible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="relative">
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="flex items-center justify-center w-16 h-16 bg-green-500 rounded-full shadow-2xl shadow-green-500/50 hover:bg-green-600 transition-colors animate-pulse-glow"
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle className="w-8 h-8 text-white" />
        </motion.a>

        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.8 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            x: isHovered ? 0 : 20,
            scale: isHovered ? 1 : 0.8,
          }}
          transition={{ duration: 0.2 }}
          className="absolute right-full mr-4 top-1/2 -translate-y-1/2 whitespace-nowrap"
        >
          <div className="bg-white rounded-xl shadow-xl px-4 py-3 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 -translate-x-2 w-0 h-0 border-l-8 border-l-white border-y-4 border-y-transparent" />
            <p className="text-accent font-semibold text-sm">
              ¡Escribinos ahora!
            </p>
            <p className="text-secondary/60 text-xs">
              Respuesta en minutos
            </p>
          </div>
        </motion.div>

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 w-16 h-16 bg-green-500 rounded-full -z-10"
        />
      </div>
    </motion.div>
  );
}
