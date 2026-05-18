"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageSquare, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Soluciones", href: "#soluciones" },
    { name: "Sectores", href: "#sectores" },
    { name: "Ventajas", href: "#ventajas" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-lg py-1" : "bg-transparent py-2"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center">
              <div className="relative w-40 h-16 sm:w-48 sm:h-20 overflow-hidden rounded-xl bg-white shadow-xl border border-primary/5">
                <Image
                  src="/assets/logo.png"
                  alt="Componentes Online Logo"
                  fill
                  className="object-contain scale-[1.8] transition-transform duration-500 hover:scale-[1.9]"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-center space-x-6 lg:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-2 py-2 rounded-md text-sm font-bold uppercase tracking-wider transition-all hover:text-primary hover:scale-105 ${
                    scrolled ? "text-corporate" : "text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://wa.me/573043235036"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-2.5 border border-transparent text-xs font-black uppercase tracking-widest rounded-full text-white bg-primary hover:bg-corporate transition-all duration-300 shadow-xl shadow-primary/20"
              >
                Cotizar
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2.5 rounded-xl transition-all ${
                scrolled ? "bg-corporate text-white" : "bg-white/10 text-white backdrop-blur-md"
              } hover:bg-primary focus:outline-none`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-screen opacity-100 visible" : "max-h-0 opacity-0 invisible"
        } bg-white shadow-2xl overflow-hidden`}
      >
        <div className="px-4 pt-4 pb-8 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-bold text-corporate hover:text-primary hover:bg-light-gray transition-all"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4">
            <a
              href="https://wa.me/573043235036"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full px-6 py-4 border border-transparent text-base font-black uppercase tracking-widest rounded-2xl text-white bg-primary hover:bg-corporate shadow-xl transition-all"
            >
              <MessageSquare className="h-5 w-5" />
              Solicitar Cotización
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
