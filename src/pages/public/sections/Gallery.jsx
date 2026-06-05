import React from 'react';

const Gallery = () => {
  return (
    <section id="galeria" className="py-32 px-8 md:px-16 bg-hecho-dark text-hecho-bg">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl mb-24 border-b border-hecho-bg/20 pb-8">Colección</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          <div className="col-span-1 md:col-span-5 md:mt-24">
            <div className="aspect-[3/4] bg-hecho-light/5 mb-6 flex items-center justify-center">
              <span className="opacity-40 uppercase tracking-widest text-sm">Fotografía Cerámica</span>
            </div>
            <h3 className="font-display text-2xl mb-2">Cerámica</h3>
            <p className="opacity-60 text-sm">Vasijas, vajillas y piezas utilitarias preparadas para tu intervención.</p>
          </div>
          
          <div className="col-span-1 md:col-span-7">
            <div className="aspect-video bg-hecho-light/5 mb-6 flex items-center justify-center">
              <span className="opacity-40 uppercase tracking-widest text-sm">Fotografía Madera</span>
            </div>
            <h3 className="font-display text-2xl mb-2">Madera</h3>
            <p className="opacity-60 text-sm">Lienzos orgánicos y piezas decorativas talladas a mano.</p>
          </div>

          <div className="col-span-1 md:col-span-8 md:col-start-3 md:mt-16">
            <div className="aspect-video bg-hecho-light/5 mb-6 flex items-center justify-center">
              <span className="opacity-40 uppercase tracking-widest text-sm">Fotografía Textiles</span>
            </div>
            <h3 className="font-display text-2xl mb-2">Textiles</h3>
            <p className="opacity-60 text-sm">Telas seleccionadas y bolsos listos para procesos de teñido y bordado.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
