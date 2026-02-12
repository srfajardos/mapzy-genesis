import Link from 'next/link';
import { Map as MapIcon, Paintbrush, ShoppingCart, Globe } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] flex items-center justify-center bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          {/* Background decoration placeholder */}
          <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Tus recuerdos, <span className="text-blue-500">mapeados.</span>
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Diseña pósters minimalistas de alta calidad de cualquier rincón de Colombia. 
            El regalo perfecto para los amantes de los viajes y la decoración.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/editor" 
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-xl"
            >
              Comenzar a Diseñar
            </Link>
            <Link 
              href="#como-funciona" 
              className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-semibold text-lg transition-all"
            >
              Cómo funciona
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="como-funciona" className="py-24 bg-white w-full">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">Tres pasos para tu mapa perfecto</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">1. Elige tu lugar</h3>
              <p className="text-slate-600">Busca cualquier ciudad o coordenadas en Colombia.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Paintbrush className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">2. Personaliza</h3>
              <p className="text-slate-600">Cambia colores, estilos y añade tus propios títulos.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <ShoppingCart className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">3. Recíbelo</h3>
              <p className="text-slate-600">Impresión de alta calidad y envío a todo el país.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
