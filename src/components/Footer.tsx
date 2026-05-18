"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  MapPin, 
  Phone, 
  Mail 
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-corporate text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <div className="relative w-56 h-28 bg-white rounded-2xl overflow-hidden shadow-xl border border-white/10">
                <Image
                  src="/assets/logo.png"
                  alt="Logo"
                  fill
                  className="object-contain scale-[2.2]"
                />
              </div>
            </Link>
            <p className="text-white/60 font-secondary text-sm leading-relaxed">
              Proveedor especializado en el suministro de soluciones técnicas para el entorno académico y científico. Calidad, cumplimiento y precisión tecnológica.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Instagram, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-all duration-300">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              Links Rápidos
              <div className="absolute -bottom-2 left-0 w-8 h-1 bg-primary"></div>
            </h4>
            <ul className="space-y-4 font-secondary text-white/70">
              {["Inicio", "Nosotros", "Soluciones", "Sectores", "Ventajas", "Contacto"].map((link) => (
                <li key={link}>
                  <Link href={`#${link.toLowerCase()}`} className="hover:text-primary transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all duration-300"></span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              Contacto
              <div className="absolute -bottom-2 left-0 w-8 h-1 bg-primary"></div>
            </h4>
            <ul className="space-y-6 font-secondary text-white/70">
              <li className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+57 304 323 5036</span>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="break-all">tiendacomponentesonline@gmail.com</span>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Cartagena – Colombia</span>
              </li>
            </ul>
          </div>

          {/* Slogan/Cert */}
          <div className="lg:text-right flex flex-col lg:items-end justify-between">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-center lg:text-right">
              <div className="text-accent font-bold text-lg mb-1 italic">Aliado en Investigación</div>
              <p className="text-xs text-white/40 uppercase tracking-[0.2em]">Especialistas en Laboratorios</p>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/40 font-secondary">
          <p>© {currentYear} COMPONENTES ONLINE. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
