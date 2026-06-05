import React from 'react';

const Agenda = () => {
  return (
    <section id="agenda" className="py-32 px-8 md:px-16 border-t border-hecho-dark/10">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl mb-16">Agenda Verano</h2>
        
        <div className="flex flex-col">
          <div className="flex flex-col md:flex-row justify-between md:items-center py-8 border-b border-hecho-dark/20 group hover:border-hecho-dark transition-colors">
            <div className="flex-1">
              <div className="text-hecho-accent text-sm font-bold uppercase tracking-widest mb-2">13 Jun // 10:00 - 13:00</div>
              <h3 className="font-display text-3xl group-hover:translate-x-2 transition-transform">Taller de Bordado de Mascotas</h3>
            </div>
            <div className="mt-4 md:mt-0 text-xl font-light">$30</div>
          </div>

          <div className="flex flex-col md:flex-row justify-between md:items-center py-8 border-b border-hecho-dark/20 group hover:border-hecho-dark transition-colors">
            <div className="flex-1">
              <div className="text-hecho-accent text-sm font-bold uppercase tracking-widest mb-2">26 Jun // 18:00 - 21:00</div>
              <h3 className="font-display text-3xl group-hover:translate-x-2 transition-transform">El Club de la Taza</h3>
            </div>
            <div className="mt-4 md:mt-0 text-xl font-light">$35</div>
          </div>

          <div className="flex flex-col md:flex-row justify-between md:items-center py-8 border-b border-hecho-dark/20 group hover:border-hecho-dark transition-colors">
            <div className="flex-1">
              <div className="text-hecho-accent text-sm font-bold uppercase tracking-widest mb-2">27 Jun // 16:00 - 18:00</div>
              <h3 className="font-display text-3xl group-hover:translate-x-2 transition-transform">Candles & Cocktails</h3>
            </div>
            <div className="mt-4 md:mt-0 text-xl font-light">$30</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Agenda;
