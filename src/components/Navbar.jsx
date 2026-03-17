import React from 'react';
import LandPage from '../pages/LandPage';



const Navbar = () => {
    return (
     // Contenedor principal con fondo transparente y padding
    <nav className="flex items-center justify-between px-10 py-6 bg-transparent absolute w-full z-10">

     {/* Logo: Usamos un div para agrupar el icono y el nombre */}
     <div className="felx items-center gap-2">
        <div className="bg-blue-600 p-1 rounded-md">    {/* Icono azul */}
            <span className='text-white font-bold text-xl'>⚡</span>
        </div>
        <span className='text-white font-bold text-xl tracking-thigth'>StartupHub</span>
     </div>

       {/* Enlaces de navegación: Ocultos en móviles, visibles en escritorio */}
       <div className='hidden md: flex gap-8 text-gray-300 text-sm font-medium uppercase'>
        <a href="" className='hover:text-white transition'>Login</a>
        <a href="" className='hover:text-white transition'>Registro</a>
        <a href="" className='hover:text-white transition'>Sobre Nosotros</a>
        <a href="" className='hover:text-white transition'>Contáctanos</a>
       </div>

       {/* Botón de acción principal (Admin) */}
       <button className='bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md '>
        Acceso Admin
       </button>
    </nav>    
    );
};

export default Navbar;
