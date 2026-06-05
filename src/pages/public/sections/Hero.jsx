import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex flex-col justify-between p-8 md:p-16 bg-hecho-dark text-hecho-light">
      <header className="flex justify-between items-center w-full">
        <div className="font-display text-2xl tracking-widest uppercase">Hecho</div>
        <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest opacity-80">
          <a href="#experiencia" className="hover:opacity-100 transition-opacity">Experiencia</a>
          <a href="#galeria" className="hover:opacity-100 transition-opacity">Galería</a>
          <a href="#agenda" className="hover:opacity-100 transition-opacity">Agenda</a>
          <a href="#rastrea" className="hover:opacity-100 transition-opacity">Rastrea</a>
        </nav>
      </header>
      
      <div className="w-full max-w-6xl mx-auto flex flex-col justify-end h-full pb-20">
        <h1 className="font-display text-6xl md:text-[8rem] leading-none tracking-tighter mb-8">
          HECHO.
        </h1>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full border-t border-hecho-light/30 pt-8">
          <p className="font-body text-xl md:text-2xl max-w-lg opacity-90 font-light mb-8 md:mb-0">
            No busques perfecto,<br/> simplemente hecho.
          </p>
          <a href="#rastrea" className="border border-hecho-light px-8 py-3 text-sm uppercase tracking-widest hover:bg-hecho-light hover:text-hecho-dark transition-colors">
            Rastrear Pieza
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
