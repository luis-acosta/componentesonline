"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send,
  MessageSquare
} from "lucide-react";

const Contact = () => {
  return (
    <section id="contacto" className="py-24 relative overflow-hidden">
      {/* Background with specified gradient: #041B4A → #2F80FF */}
      <div className="absolute inset-0 bg-gradient-to-br from-corporate via-corporate to-primary"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Info Side */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-2">Canales de Atención</h2>
              <h3 className="text-3xl md:text-5xl font-extrabold mb-8">Solicita información o cotización</h3>
              <p className="text-lg text-white/80 mb-12 font-secondary leading-relaxed">
                Estamos listos para atender los requerimientos técnicos de tu institución. Nuestro equipo te brindará una respuesta ágil y personalizada.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Phone className="h-6 w-6 text-accent group-hover:text-corporate" />
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase text-accent/80 tracking-widest mb-1">WhatsApp</div>
                    <div className="text-2xl font-bold">304 323 5036</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Mail className="h-6 w-6 text-accent group-hover:text-corporate" />
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase text-accent/80 tracking-widest mb-1">Correo Electrónico</div>
                    <div className="text-xl font-bold break-all">tiendacomponentesonline@gmail.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-accent transition-colors">
                    <MapPin className="h-6 w-6 text-accent group-hover:text-corporate" />
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase text-accent/80 tracking-widest mb-1">Ubicación</div>
                    <div className="text-xl font-bold">Cartagena, Colombia</div>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <a 
                  href="https://wa.me/573043235036"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-corporate font-extrabold rounded-2xl shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  <MessageSquare className="h-6 w-6" />
                  Escribir por WhatsApp
                </a>
              </div>
            </motion.div>
          </div>

          {/* Form Side */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-corporate mb-2 uppercase tracking-wider">Nombre Completo</label>
                    <input type="text" className="w-full px-5 py-4 bg-light-gray border-none rounded-xl text-corporate font-secondary focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Juan Pérez" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-corporate mb-2 uppercase tracking-wider">Empresa / Universidad</label>
                    <input type="text" className="w-full px-5 py-4 bg-light-gray border-none rounded-xl text-corporate font-secondary focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Empresa / Universidad" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-corporate mb-2 uppercase tracking-wider">Correo Electrónico</label>
                    <input type="email" className="w-full px-5 py-4 bg-light-gray border-none rounded-xl text-corporate font-secondary focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="juan@ejemplo.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-corporate mb-2 uppercase tracking-wider">Teléfono</label>
                    <input type="tel" className="w-full px-5 py-4 bg-light-gray border-none rounded-xl text-corporate font-secondary focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="+57 300 000 0000" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-corporate mb-2 uppercase tracking-wider">Mensaje / Requerimiento</label>
                  <textarea rows={4} className="w-full px-5 py-4 bg-light-gray border-none rounded-xl text-corporate font-secondary focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Describa los componentes o equipos que necesita..."></textarea>
                </div>

                <button type="submit" className="w-full py-5 bg-primary hover:bg-corporate text-white font-extrabold rounded-2xl flex items-center justify-center gap-3 shadow-xl transition-all duration-300 group">
                  <Send className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                  Enviar Solicitud
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
