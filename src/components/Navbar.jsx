import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Mi Portafolio</h1>
          
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('inicio')} className="hover:text-blue-600 transition">Inicio</button>
            <button onClick={() => scrollToSection('sobre-mi')} className="hover:text-blue-600 transition">Sobre mí</button>
            <button onClick={() => scrollToSection('habilidades')} className="hover:text-blue-600 transition">Habilidades</button>
            <button onClick={() => scrollToSection('proyectos')} className="hover:text-blue-600 transition">Proyectos</button>
            <button onClick={() => scrollToSection('educacion')} className="hover:text-blue-600 transition">Educación</button>
            <button onClick={() => scrollToSection('contacto')} className="hover:text-blue-600 transition">Contacto</button>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 flex flex-col space-y-4">
            <button onClick={() => scrollToSection('inicio')} className="hover:text-blue-600 transition">Inicio</button>
            <button onClick={() => scrollToSection('sobre-mi')} className="hover:text-blue-600 transition">Sobre mí</button>
            <button onClick={() => scrollToSection('habilidades')} className="hover:text-blue-600 transition">Habilidades</button>
            <button onClick={() => scrollToSection('proyectos')} className="hover:text-blue-600 transition">Proyectos</button>
            <button onClick={() => scrollToSection('educacion')} className="hover:text-blue-600 transition">Educación</button>
            <button onClick={() => scrollToSection('contacto')} className="hover:text-blue-600 transition">Contacto</button>
          </div>
        )}
      </div>
    </nav>
  );
};