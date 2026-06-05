import React from 'react';

const Experience = () => {
  return (
    <section id="experiencia" className="py-32 px-8 md:px-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="font-display text-4xl md:text-5xl mb-8 leading-tight">
          Un espacio diseñado <br/> para desconectar.
        </h2>
        <div className="font-body text-lg opacity-80 space-y-6 leading-relaxed max-w-lg">
          <p>
            Hecho es un estudio de arte y café de especialidad. Hemos creado un ambiente sofisticado pero accesible, donde el proceso creativo toma protagonismo.
          </p>
          <p>
            Nuestro equipo está dedicado a guiarte a través de una experiencia sensorial completa, ofreciéndote las herramientas y el entorno ideal para crear obras de cerámica, madera o textiles de alta calidad.
          </p>
        </div>
      </div>
      <div className="aspect-[4/5] bg-hecho-dark/5 w-full flex items-center justify-center p-8">
         <span className="opacity-40 uppercase tracking-widest text-sm">Fotografía Interior Estudio</span>
      </div>
    </section>
  );
};

export default Experience;
