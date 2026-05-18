"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const About = () => {
  const highlights = [
    "Cumplimiento Institucional",
    "Disponibilidad de Consumibles",
    "Referencias Específicas",
    "Soluciones Técnicas Confiables",
  ];

  return (
    <section id="nosotros" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6">
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-2">Sobre Nosotros</h2>
              <h3 className="text-3xl md:text-5xl font-extrabold text-corporate leading-tight">
                Especialistas en soluciones para laboratorios
              </h3>
            </div>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed font-secondary">
              COMPONENTES ONLINE nace en Cartagena en el año 2024 con el propósito de facilitar el acceso a materiales, consumibles y equipos especializados para laboratorios universitarios y centros de investigación.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed font-secondary">
              Nuestro enfoque está orientado a instituciones académicas que requieren un proveedor ágil, transparente y con capacidad de respuesta técnica.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-corporate">{item}</span>
                </div>
              ))}
            </div>

            <div className="p-8 bg-light-gray rounded-2xl border-l-4 border-primary">
              <h4 className="text-xl font-bold text-corporate mb-3">Nuestra Misión</h4>
              <p className="text-gray-700 italic font-secondary">
                &quot;Brindar soluciones confiables para laboratorios académicos e institucionales mediante el suministro de componentes, consumibles y equipos especializados, apoyando el desarrollo científico, tecnológico y educativo.&quot;
              </p>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-full aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/assets/about.png"
                alt="Equipos de Laboratorio Especializados"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-corporate/40 to-transparent"></div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
