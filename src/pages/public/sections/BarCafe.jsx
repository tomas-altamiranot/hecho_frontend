import React from 'react';

const BarCafe = () => {
  return (
    <section className="py-32 px-8 md:px-16 max-w-7xl mx-auto flex flex-col md:flex-row-reverse gap-16 items-center">
      <div className="flex-1 w-full">
        <h2 className="font-display text-4xl md:text-5xl mb-8">Barra & Café</h2>
        <p className="font-body text-lg opacity-80 leading-relaxed mb-10 max-w-md">
          Complementa tu proceso creativo con nuestra selección de café de especialidad y repostería artesanal, cuidadosamente curada para ofrecer una experiencia gastronómica completa.
        </p>
        <button className="border-b border-hecho-dark pb-1 text-sm uppercase tracking-widest hover:opacity-60 transition-opacity">
          Descargar Menú [PDF]
        </button>
      </div>
      <div className="flex-1 w-full aspect-square bg-hecho-dark/5 flex items-center justify-center p-8">
         <span className="opacity-40 uppercase tracking-widest text-sm">Fotografía Barra</span>
      </div>
    </section>
  );
};

export default BarCafe;
