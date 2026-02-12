'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Map as MapIcon, Palette, Download, Sparkles } from 'lucide-react';

const HERO_IMAGES = [
  '/slide1.png',
  '/slide2.png',
  '/slide3.png',
  '/slide4.png',
  '/slide5.png',
  '/slide6.png'
];

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      // Sincronizamos el cambio de src con el punto de opacidad cero
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        setIsFading(false);
      }, 500); 
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <MapIcon size={18} className="text-white" />
            </div>
            <span className="font-sans font-black tracking-tighter text-xl text-white">MAPZY</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Características</a>
            <a href="#" className="hover:text-white transition-colors">Galería</a>
            <Link 
              href="/editor" 
              className="px-5 py-2.5 bg-white text-slate-950 rounded-full font-bold hover:bg-slate-200 transition-all active:scale-95"
            >
              Empezar ahora
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
        {/* Subtle Background Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content (Copy) */}
          <div className="relative z-10 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} />
              <span>Calidad de Galería de Arte</span>
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight text-white">
              Convierte tus <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400">Viajes en Arte</span>.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Diseña pósters minimalistas de tus lugares favoritos en Colombia. Calidad de museo, tipografía editorial y cartografía premium.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link 
                href="/editor" 
                className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                Crear mi Mapa
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="w-full sm:w-auto px-8 py-4 bg-transparent text-white border border-white/20 rounded-2xl font-bold text-lg hover:bg-white/5 transition-all">
                Ver Galería
              </button>
            </div>
          </div>

          {/* Right: Clean & Raw Image Showcase */}
          <div className="relative flex justify-center items-center h-[500px] lg:h-[650px] w-full overflow-hidden">
            {/* Visual focus on the image itself, no frame, no perspective */}
            <img 
              key={HERO_IMAGES[currentImageIndex]}
              src={HERO_IMAGES[currentImageIndex]} 
              alt="Application Showcase"
              className={`max-h-full max-w-full object-contain transition-opacity duration-1000 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`}
            />
            
            {/* Ambient decoration (Soft glows around the image) */}
            <div className="absolute -z-10 w-full h-full flex items-center justify-center">
              <div className="w-3/4 h-3/4 bg-indigo-500/5 blur-[100px] rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-slate-900/30 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-20">
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-white">Diseño Profesional en 3 Pasos</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">No necesitas ser diseñador para crear una obra maestra.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<MapIcon className="text-indigo-400" />}
              title="Elige tu Lugar"
              description="Busca cualquier ciudad, pueblo o barrio de Colombia. Nuestra cartografía es precisa y detallada."
            />
            <FeatureCard 
              icon={<Palette className="text-violet-400" />}
              title="Personaliza el Estilo"
              description="Desde el minimalismo nórdico hasta el futurismo hackerman. Cambia colores, fuentes y marcos."
            />
            <FeatureCard 
              icon={<Download className="text-emerald-400" />}
              title="Listo para Imprimir"
              description="Descarga en alta resolución (300 DPI) optimizado para tamaños de póster estándar."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 text-center">
        <p className="text-slate-500 text-sm font-medium">
          © 2026 MAPZY STUDIO. Hecho con pasión por el diseño y la cartografía.
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group p-10 bg-slate-900/50 border border-white/5 rounded-3xl hover:border-indigo-500/30 transition-all hover:-translate-y-2">
      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
