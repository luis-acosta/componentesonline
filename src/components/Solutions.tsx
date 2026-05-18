"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Package, 
  Cpu, 
  FlaskRound as Flask, 
  Ship 
} from "lucide-react";

const Solutions = () => {
  const categories = [
    {
      title: "Consumibles",
      icon: Package,
      items: [
        "Aseo, Limpieza y Bioseguridad",
        "Metalografía",
        "Electrónica",
        "Metalmecánica y Mecanizado",
        "Ensayos y Laboratorio de Suelos"
      ],
      color: "from-blue-500 to-blue-700"
    },
    {
      title: "Componentes Especializados",
      icon: Cpu,
      items: ["Sensores", "Placas electrónicas", "Conectores", "Módulos de automatización", "Actuadores"],
      color: "from-indigo-600 to-indigo-800"
    },
    {
      title: "Equipos de Laboratorio",
      icon: Flask,
      items: ["Instrumentación", "Equipos de medición", "Accesorios", "Herramientas técnicas", "Microscopios"],
      color: "from-corporate to-black"
    },
    {
      title: "Importaciones Especializadas",
      icon: Ship,
      items: ["Equipos bajo requerimiento", "Referencias específicas", "Productos de difícil acceso", "Gestión logística"],
      color: "from-primary to-blue-400"
    }
  ];

  return (
    <section id="soluciones" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-2">Nuestro Catálogo</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-corporate">Productos y Soluciones</h3>
          <p className="max-w-2xl mx-auto mt-4 text-gray-600 font-secondary text-lg">
            Suministramos todo lo necesario para la operación continua de laboratorios de alta tecnología e investigación.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group overflow-hidden rounded-3xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-90 transition-all duration-500 group-hover:opacity-100`}></div>
              
              <div className="relative p-10 flex flex-col h-full text-white">
                <div className="mb-6">
                  <cat.icon className="h-12 w-12 text-white/80 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
                </div>
                
                <h4 className="text-3xl font-bold mb-6">{cat.title}</h4>
                
                <ul className="space-y-3 mb-8 flex-grow">
                  {cat.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/90">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                      <span className="font-secondary font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <a 
                  href="https://wa.me/573043235036" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-4 bg-white/10 backdrop-blur-md rounded-xl font-bold hover:bg-white hover:text-corporate transition-all duration-300"
                >
                  Solicitar catálogo específico
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center group-hover:bg-accent group-hover:text-corporate">
                    <span className="text-lg">→</span>
                  </div>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
