import React from 'react';
import Hero from './Hero';
import Navbar from './Navbar';

const LandPage = () => {


  return (
    <div className="min-h-screen bg-black font-sans">
      {/* Llamamos a los componentes en orden */}
      <Navbar />
      <Hero />
    </div>
  );
};

export default LandPage;