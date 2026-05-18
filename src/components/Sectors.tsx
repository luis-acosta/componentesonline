"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  Microscope, 
  Cpu, 
  Settings, 
  FlaskConical, 
  Building2, 
  Binary 
} from "lucide-react";

const Sectors = () => {
  const sectors = [
    { name: "Laboratorios de Universidades", icon: GraduationCap },
    { name: "Laboratorios de Investigación", icon: Microscope },
    { name: "Laboratorios de Ingeniería", icon: Settings },
    { name: "Laboratorios de Electrónica", icon: Cpu },
    { name: "Laboratorios de Automatización", icon: Binary },
    { name: "Laboratorios Químicos", icon: FlaskConical },
    { name: "Laboratorios de Instituciones Técnicas", icon: Building2 },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="sectores" className="py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-2">Presencia Multidisciplinaria</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-corporate">Sectores que atendemos</h3>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {sectors.map((sector, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <sector.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-corporate group-hover:text-primary transition-colors">
                {sector.name}
              </h4>
              <div className="w-10 h-1 bg-primary/20 mt-4 rounded-full group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
          
          <motion.div
            variants={item}
            className="bg-primary p-8 rounded-2xl shadow-xl flex flex-col justify-center items-center text-center text-white"
          >
            <h4 className="text-xl font-bold mb-2">¿Tu sector no está en la lista?</h4>
            <p className="text-sm text-white/80 mb-4">Contáctanos para soluciones a medida.</p>
            <a href="#contacto" className="text-xs font-bold uppercase tracking-widest bg-white text-primary px-4 py-2 rounded-full hover:bg-corporate hover:text-white transition-colors">
              Consultar ahora
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Sectors;
