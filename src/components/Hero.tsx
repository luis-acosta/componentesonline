"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, ExternalLink } from "lucide-react";

const BrandLogo = ({ brand }: { brand: { name: string; logo: React.ReactNode } }) => {
  return (
    <div className="bg-white border border-gray-200/80 rounded-xl shadow-sm px-5 py-3 flex items-center justify-center w-36 sm:w-40 h-16 shrink-0 transition-all duration-300 hover:shadow-md hover:border-primary/30 select-none">
      <div className="flex items-center justify-center w-full h-full">
        {brand.logo}
      </div>
    </div>
  );
};

const Hero = () => {
  const brands = [
    {
      name: "Siemens",
      logo: (
        <svg viewBox="0 0 120 30" className="w-24 sm:w-28 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="6" y="21" font-family="'Inter', 'Helvetica Neue', sans-serif" font-weight="900" font-size="18" letter-spacing="1.2" fill="#00828a">SIEMENS</text>
        </svg>
      )
    },
    {
      name: "Schneider Electric",
      logo: (
        <svg viewBox="0 0 150 30" className="w-28 sm:w-32 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(4, 4)">
            <rect x="0" y="2" width="18" height="18" rx="4" fill="#3dcd58" />
            <path d="M4 11C7 6 11 16 13 11" stroke="white" stroke-width="2" stroke-linecap="round" />
          </g>
          <text x="28" y="15" font-family="'Inter', sans-serif" font-weight="800" font-size="11" fill="#3dcd58" letter-spacing="-0.3">Schneider</text>
          <text x="28" y="24" font-family="'Inter', sans-serif" font-weight="400" font-size="10" fill="#2d3748">Electric</text>
        </svg>
      )
    },
    {
      name: "Omron",
      logo: (
        <svg viewBox="0 0 120 30" className="w-24 sm:w-28 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="8" y="21" font-family="'Inter', 'Arial Black', sans-serif" font-weight="900" font-size="20" letter-spacing="-0.5" fill="#005cbf">OMRON</text>
        </svg>
      )
    },
    {
      name: "Legrand",
      logo: (
        <svg viewBox="0 0 120 30" className="w-24 sm:w-28 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(6, 6)">
            <rect x="0" y="0" width="16" height="16" rx="2" stroke="#e53e3e" stroke-width="2.5" fill="none" />
            <line x1="4" y1="8" x2="12" y2="8" stroke="#e53e3e" stroke-width="2.5" />
          </g>
          <text x="28" y="20" font-family="'Inter', sans-serif" font-weight="300" font-size="17" letter-spacing="-0.5" fill="#2d3748">legrand</text>
        </svg>
      )
    },
    {
      name: "Agilent Technologies",
      logo: (
        <svg viewBox="0 0 130 30" className="w-26 sm:w-30 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(4, 5)">
            <circle cx="8" cy="8" r="6" stroke="#1a56db" stroke-width="1.8" />
            <circle cx="8" cy="8" r="2.5" fill="#008080" />
            <line x1="8" y1="0" x2="8" y2="16" stroke="#1a56db" stroke-width="1.2" />
            <line x1="0" y1="8" x2="16" y2="8" stroke="#1a56db" stroke-width="1.2" />
          </g>
          <text x="26" y="16" font-family="'Inter', sans-serif" font-weight="800" font-size="13" fill="#1a56db" letter-spacing="-0.5">Agilent</text>
          <text x="26" y="24" font-family="'Inter', sans-serif" font-weight="400" font-size="7" fill="#718096" letter-spacing="0.5">TECHNOLOGIES</text>
        </svg>
      )
    },
    {
      name: "Eppendorf",
      logo: (
        <svg viewBox="0 0 120 30" className="w-24 sm:w-28 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(4, 6)">
            <path d="M2 11 C 4 4, 7 4, 9 11 C 11 18, 14 18, 16 11" stroke="#004b93" stroke-width="2.5" stroke-linecap="round" fill="none" />
          </g>
          <text x="26" y="20" font-family="'Inter', sans-serif" font-weight="800" font-size="13" letter-spacing="-0.5" fill="#004b93">eppendorf</text>
        </svg>
      )
    },
    {
      name: "Tektronix",
      logo: (
        <svg viewBox="0 0 120 30" className="w-24 sm:w-28 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(4, 5)">
            <path d="M1 12 L5 2 L8 16 L11 8 H15" stroke="#e02424" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          </g>
          <text x="23" y="19" font-family="'Inter', sans-serif" font-weight="900" font-style="italic" font-size="14" letter-spacing="-0.5" fill="#e02424">Tektronix</text>
        </svg>
      )
    },
    {
      name: "Fluke",
      logo: (
        <svg viewBox="0 0 100 30" className="w-20 sm:w-24 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="3" width="70" height="24" rx="4" fill="#ffcc00" />
          <text x="50" y="21" font-family="'Inter', 'Arial Black', sans-serif" font-weight="900" font-size="15" letter-spacing="0.5" fill="#000000" text-anchor="middle">FLUKE</text>
        </svg>
      )
    },
    {
      name: "Microchip",
      logo: (
        <svg viewBox="0 0 130 30" className="w-26 sm:w-30 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(6, 6)">
            <rect x="0" y="0" width="16" height="16" rx="2" fill="#e53e3e" />
            <rect x="4" y="4" width="8" height="8" fill="white" />
          </g>
          <text x="28" y="20" font-family="'Inter', sans-serif" font-weight="800" font-size="13" letter-spacing="1.2" fill="#2d3748">MICROCHIP</text>
        </svg>
      )
    },
    {
      name: "STMicroelectronics",
      logo: (
        <svg viewBox="0 0 130 30" className="w-26 sm:w-30 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(4, 5)">
            <path d="M2 15 C 2 2, 14 2, 14 15" stroke="#e53e3e" stroke-width="3" fill="none" stroke-linecap="round" />
            <text x="18" y="16" font-family="'Inter', sans-serif" font-weight="900" font-size="17" fill="#002f6c" letter-spacing="-1">ST</text>
          </g>
          <text x="44" y="20" font-family="'Inter', sans-serif" font-weight="400" font-size="8" fill="#718096" letter-spacing="0.2">Microelectronics</text>
        </svg>
      )
    },
    {
      name: "Altera",
      logo: (
        <svg viewBox="0 0 120 30" className="w-24 sm:w-28 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(6, 7)">
            <circle cx="2" cy="2" r="1.8" fill="#005a9c" />
            <circle cx="7" cy="2" r="1.8" fill="#005a9c" />
            <circle cx="12" cy="2" r="1.8" fill="#005a9c" />
            <circle cx="2" cy="7" r="1.8" fill="#005a9c" />
            <circle cx="7" cy="7" r="1.8" fill="#005a9c" />
            <circle cx="12" cy="7" r="1.8" fill="#005a9c" />
            <circle cx="2" cy="12" r="1.8" fill="#005a9c" />
            <circle cx="7" cy="12" r="1.8" fill="#005a9c" />
            <circle cx="12" cy="12" r="1.8" fill="#005a9c" />
          </g>
          <text x="26" y="20" font-family="'Inter', sans-serif" font-weight="800" font-size="14" letter-spacing="1" fill="#005a9c">ALTERA</text>
        </svg>
      )
    },
    {
      name: "Xilinx",
      logo: (
        <svg viewBox="0 0 120 30" className="w-24 sm:w-28 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(4, 5)">
            <path d="M1 2 L6 10 L1 18" stroke="#d61c4e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            <path d="M11 2 L6 10 L11 18" stroke="#d61c4e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          </g>
          <text x="20" y="19" font-family="'Inter', sans-serif" font-weight="900" font-style="italic" font-size="15" letter-spacing="0.8" fill="#d61c4e">XILINX</text>
        </svg>
      )
    },
    {
      name: "Terasic",
      logo: (
        <svg viewBox="0 0 120 30" className="w-24 sm:w-28 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(6, 6)">
            <rect x="0" y="0" width="16" height="16" rx="2" fill="#005a9c" />
            <line x1="8" y1="0" x2="8" y2="16" stroke="white" stroke-width="1.5" />
            <line x1="0" y1="8" x2="16" y2="8" stroke="white" stroke-width="1.5" />
          </g>
          <text x="28" y="20" font-family="'Inter', sans-serif" font-weight="700" font-size="14" fill="#2d3748">terasic</text>
        </svg>
      )
    },
  ];

  return (
    <section id="inicio" className="relative min-h-screen w-full flex items-center overflow-hidden pt-20 pb-36">
      {/* Background Image with 3-second premium entrance reveal animation */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.15, opacity: 0, filter: "blur(8px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{
            duration: 3,
            ease: [0.16, 1, 0.3, 1], // Ultra-smooth cubic bezier ease-out curve
          }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="/assets/hero.png"
            alt="Modern Science Laboratory"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        {/* Lighter Gradient Overlay for premium feel and legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-corporate/80 via-corporate/55 to-corporate/35 backdrop-blur-[1px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-accent uppercase bg-accent/10 border border-accent/20 rounded-full">
              Innovación y Tecnología Científica
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-[54px] font-extrabold text-white leading-tight mb-6">
              Soluciones especializadas para <span className="text-primary">laboratorios</span> universitarios e institucionales
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-secondary">
              COMPONENTES ONLINE es el aliado estratégico para el suministro de consumibles, componentes y equipos especializados. Potenciamos la investigación académica con soluciones confiables y atención personalizada.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/573043235036"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-2xl shadow-primary/40 hover:bg-white hover:text-corporate transition-all duration-300 group"
              >
                Solicitar Cotización
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#nosotros"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                Conocer Más
                <ExternalLink className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative element for smooth white section blend */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white via-white/80 to-transparent z-10"></div>

      {/* Brands Marquee Banner styled precisely like the user's screenshot */}
      <div className="absolute bottom-0 left-0 w-full z-20 bg-[#f8fafc] border-y border-gray-200/80 py-6 animate-marquee-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex items-center gap-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-corporate">
            Fabricantes Destacados
          </span>
          <div className="h-[2px] bg-gray-200/60 flex-grow rounded-full"></div>
          <span className="hidden md:inline text-[9px] text-gray-400 tracking-wider">
            (Pasa el cursor para pausar)
          </span>
        </div>
        <div className="relative w-full overflow-hidden">
          {/* Faders for marquee edges in light grey-blue */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#f8fafc] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#f8fafc] to-transparent z-10 pointer-events-none"></div>
          
          <div className="flex gap-4 sm:gap-6 animate-marquee whitespace-nowrap w-max">
            {/* First set of brands */}
            {brands.map((brand, idx) => (
              <BrandLogo key={idx} brand={brand} />
            ))}
            {/* Second set of brands for seamless looping */}
            {brands.map((brand, idx) => (
              <BrandLogo key={`dup-${idx}`} brand={brand} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
