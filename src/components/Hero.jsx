import React from 'react';
import LandPage from '../pages/LandPage';

const Hero = () => {
  return (
    // Sección principal con imagen de fondo centrada y oscurecida
    <section className="relative h-screen flex items-center bg-black overflow-hidden">
      
      {/* Imagen de fondo con filtro oscuro (Overlay) para legibilidad */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.pinimg.com/736x/c0/e8/d4/c0e8d4481e12ad56331b323cf735ddcf.jpg" 
          alt="Dashboard Car" 
          className="w-full h-full object-cover opacity-40" // Opacidad baja para el fondo oscuro
        />
      </div>

      {/* Contenido de texto */}
      <div className="relative z-10 px-10 max-w-3xl">
        <p className="text-blue-500 uppercase tracking-widest text-xs font-bold mb-4">
          Inversiones de clase mundial
        </p>
        
        <h1 className="text-6xl font-extrabold text-white leading-tight mb-6">
          El Futuro de su <span className="text-blue-500">Patrimonio</span> en Tiempo Real.
        </h1>

        <p className="text-gray-400 text-lg mb-10 max-w-xl">
          Acceda a oportunidades exclusivas en startups, real estate de lujo y mercados globales 
          con la tecnología más avanzada del sector financiero.
        </p>

        {/* Botones de llamada a la acción (CTA) */}
        <div className="flex gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold flex items-center gap-2">
            Comenzar Ahora <span>→</span>
          </button>
          <button className="border border-gray-600 hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-bold transition">
            Analizar Portafolio
          </button>
        </div>
      </div>

      {/* Widget de Capital (Esquina inferior derecha) */}
      <div className="absolute bottom-10 right-10 bg-gray-900/80 p-6 rounded-xl border border-gray-800 backdrop-blur-md">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-400 text-xs">Capital Administrado</span>
          <span className="text-green-500 text-xs font-bold">+18%</span>
        </div>
        <div className="text-3xl font-bold text-white">$42.8M</div>
        <div className="w-full bg-gray-700 h-1 mt-4 rounded-full">
          <div className="bg-blue-500 h-1 w-3/4 rounded-full"></div> {/* Barra de progreso */}
        </div>
      </div>
    </section>
  );
};

export default Hero;