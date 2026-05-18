"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  TrendingDown, 
  ShieldCheck, 
  Star, 
  Truck, 
  UserRoundCheck 
} from "lucide-react";

const Advantages = () => {
  const advantages = [
    {
      title: "Bajos costos",
      desc: "Soluciones orientadas a optimizar presupuestos sin comprometer la calidad técnica.",
      icon: TrendingDown
    },
    {
      title: "Calidad y cumplimiento",
      desc: "Procesos enfocados en tiempos de respuesta ágiles y estándares institucionales.",
      icon: ShieldCheck
    },
    {
      title: "Productos únicos",
      desc: "Capacidad de conseguir referencias especializadas para proyectos científicos.",
      icon: Star
    },
    {
      title: "Importación especializada",
      desc: "Gestión completa de importación de equipos y componentes bajo requerimiento.",
      icon: Truck
    },
    {
      title: "Atención personalizada",
      desc: "Asesoría enfocada en las necesidades reales de universidades y entornos técnicos.",
      icon: UserRoundCheck
    }
  ];

  return (
    <section id="ventajas" className="py-24 bg-corporate text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[100px] rounded-full -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 blur-[100px] rounded-full -ml-48 -mb-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-2">Valores Diferenciales</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold mb-6">¿Por qué elegir COMPONENTES ONLINE?</h3>
          <div className="w-24 h-1.5 bg-primary rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((adv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                <adv.icon className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-2xl font-bold mb-4">{adv.title}</h4>
              <p className="text-white/70 font-secondary leading-relaxed">
                {adv.desc}
              </p>
            </motion.div>
          ))}
          
          <div className="flex items-center justify-center p-8 border-2 border-dashed border-white/20 rounded-2xl group hover:border-accent transition-colors">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">100%</div>
              <p className="text-sm font-bold uppercase tracking-widest">Compromiso Técnico</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advantages;
