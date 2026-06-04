import React, { useState } from 'react';

const LandingPage = () => {
  const [trackingCode, setTrackingCode] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    if (trackingCode.trim() !== '') {
      // Mock result for demonstration
      setSearchResult({
        code: trackingCode,
        status: 'horno', // 'pintada', 'horno', 'lista'
        date: '10 de Junio'
      });
    }
  };

  return (
    <div className="min-h-screen bg-hecho-bg font-body text-hecho-text selection:bg-hecho-light selection:text-hecho-dark">
      
      {/* 1. Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-hecho-dark text-hecho-light">
        {/* Decorative background overlay - organic shape simulation */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-hecho-accent via-hecho-dark to-hecho-dark pointer-events-none"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          {/* Text Logo as placeholder for the real image logo */}
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6 text-hecho-light">
            HECHO
          </h1>
          <p className="font-display text-3xl md:text-5xl md:leading-tight mb-12 max-w-2xl text-hecho-bg">
            No busques perfecto,<br/> simplemente hecho.
          </p>
          <a href="#rastrea" className="bg-hecho-accent text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
            Rastrea tu obra
          </a>
        </div>
      </section>

      {/* 2. Nuestra Esencia */}
      <section className="py-24 px-6 md:px-12 max-w-5xl mx-auto text-center">
        <h2 className="font-display text-4xl text-hecho-dark mb-8">Nuestra Esencia</h2>
        <div className="space-y-6 text-lg md:text-xl text-hecho-text leading-relaxed max-w-3xl mx-auto">
          <p>
            Hecho es un refugio para dejar salir a tu artista interior. Creemos firmemente que el arte no es solo para expertos, sino una forma de terapia, expresión y conexión genuina.
          </p>
          <p>
            Liderado por Elena y nuestro cálido equipo, cada rincón de este espacio ha sido diseñado para brindarte una experiencia inolvidable. Te invitamos a relajarte, tomar un pincel y disfrutar del proceso de creación sin juicios.
          </p>
        </div>
      </section>

      {/* 3. Nuestros Lienzos */}
      <section className="py-24 bg-white/50 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl text-hecho-dark mb-12 text-center">Nuestros Lienzos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Cerámica */}
            <div className="organic-card p-8 flex flex-col items-center text-center aspect-square justify-center">
              <div className="w-24 h-24 bg-hecho-light rounded-full mb-6 flex items-center justify-center">
                {/* Placeholder icon */}
                <span className="text-3xl text-hecho-dark">🏺</span>
              </div>
              <h3 className="font-display text-2xl text-hecho-dark mb-3">Cerámica</h3>
              <p className="text-hecho-text/80">Tazas, vajillas, personajes y floreros listos para tus colores.</p>
            </div>
            
            {/* Madera */}
            <div className="organic-card p-8 flex flex-col items-center text-center aspect-square justify-center">
              <div className="w-24 h-24 bg-hecho-light rounded-full mb-6 flex items-center justify-center">
                <span className="text-3xl text-hecho-dark">🪵</span>
              </div>
              <h3 className="font-display text-2xl text-hecho-dark mb-3">Madera</h3>
              <p className="text-hecho-text/80">Piezas decorativas y utilitarias con la calidez de la naturaleza.</p>
            </div>

            {/* Textiles */}
            <div className="organic-card p-8 flex flex-col items-center text-center aspect-square justify-center">
              <div className="w-24 h-24 bg-hecho-light rounded-full mb-6 flex items-center justify-center">
                <span className="text-3xl text-hecho-dark">🧵</span>
              </div>
              <h3 className="font-display text-2xl text-hecho-dark mb-3">Textiles</h3>
              <p className="text-hecho-text/80">Bolsos y telas preparadas para bordado y pintura en tela.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Barra de Arte & Café */}
      <section className="py-24 px-6 md:px-12 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <h2 className="font-display text-4xl text-hecho-dark">Barra de Arte & Café</h2>
          <p className="text-lg leading-relaxed">
            La creatividad se alimenta mejor con una buena taza de café y sabores auténticos. Nuestra barra ofrece repostería artesanal, cafés de especialidad y bebidas refrescantes pensadas para acompañarte mientras pintas.
          </p>
          <button className="inline-block mt-4 border-2 border-hecho-dark text-hecho-dark bg-transparent px-8 py-3 rounded-full font-medium hover:bg-hecho-dark hover:text-hecho-light transition-colors">
            Ver Menú
          </button>
        </div>
        <div className="flex-1 w-full aspect-[4/3] bg-hecho-light rounded-3xl overflow-hidden relative shadow-inner flex items-center justify-center">
             <span className="text-hecho-dark/40 font-display text-xl">Imagen de la Cafetería</span>
        </div>
      </section>

      {/* 5. Agenda de Verano */}
      <section className="py-24 bg-hecho-dark text-hecho-bg px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl text-hecho-light mb-12 text-center">Agenda de Verano</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Event 1 */}
            <div className="bg-[#153D52] p-8 rounded-[24px] border border-white/10 hover:-translate-y-1 transition-transform">
              <div className="text-hecho-accent font-display text-lg mb-2">13 de Junio</div>
              <h3 className="font-display text-2xl mb-4">Taller de Bordado de Mascotas</h3>
              <div className="flex justify-between items-center text-sm opacity-80 border-t border-white/10 pt-4 mt-4">
                <span>10h00 - 13h00</span>
                <span className="font-medium">$30</span>
              </div>
            </div>

            {/* Event 2 */}
            <div className="bg-[#153D52] p-8 rounded-[24px] border border-white/10 hover:-translate-y-1 transition-transform">
              <div className="text-hecho-accent font-display text-lg mb-2">26 de Junio</div>
              <h3 className="font-display text-2xl mb-4">El Club de la Taza</h3>
              <div className="flex justify-between items-center text-sm opacity-80 border-t border-white/10 pt-4 mt-4">
                <span>18h00 - 21h00</span>
                <span className="font-medium">$35</span>
              </div>
            </div>

            {/* Event 3 */}
            <div className="bg-[#153D52] p-8 rounded-[24px] border border-white/10 hover:-translate-y-1 transition-transform">
              <div className="text-hecho-accent font-display text-lg mb-2">27 de Junio</div>
              <h3 className="font-display text-2xl mb-4">Candles & Cocktails</h3>
              <div className="flex justify-between items-center text-sm opacity-80 border-t border-white/10 pt-4 mt-4">
                <span>16h00 - 18h00</span>
                <span className="font-medium">$30</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Reserva y Rastrea */}
      <section id="rastrea" className="py-24 px-6 md:px-12 max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
        
        {/* Calendar Placeholder */}
        <div className="flex-1 organic-card p-10">
          <h2 className="font-display text-3xl text-hecho-dark mb-6">Reserva tu mesa</h2>
          <p className="text-hecho-text/80 mb-8">Asegura tu espacio para crear. Selecciona la fecha y hora de tu visita.</p>
          <div className="w-full aspect-square bg-hecho-bg/50 border-2 border-dashed border-hecho-dark/20 rounded-2xl flex items-center justify-center text-hecho-dark/40 font-display">
            [ Componente de Calendario Aquí ]
          </div>
        </div>

        {/* Tracker */}
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="font-display text-3xl text-hecho-dark mb-6">Rastrea tu obra</h2>
          <p className="text-hecho-text/80 mb-8">¿Terminaste de pintar? Ingresa tu código para saber cuándo retirar tu pieza de cerámica.</p>
          
          <form onSubmit={handleTrack} className="flex gap-4 mb-10">
            <input 
              type="text" 
              value={trackingCode}
              onChange={(e) => setTrackingCode(e.target.value)}
              placeholder="Ej. HCH-001" 
              className="flex-1 bg-white border border-hecho-dark/20 rounded-full px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-hecho-accent focus:border-transparent transition-all shadow-sm"
            />
            <button type="submit" className="bg-hecho-accent text-white px-8 py-4 rounded-full font-medium hover:bg-opacity-90 transition-colors shadow-sm whitespace-nowrap">
              Buscar
            </button>
          </form>

          {/* Stepper Result */}
          {searchResult && (
            <div className="organic-card p-8 bg-hecho-light/30 border border-hecho-light">
              <h3 className="font-display text-xl text-hecho-dark mb-6 flex justify-between items-center">
                <span>Pieza: {searchResult.code}</span>
                <span className="text-sm font-body opacity-70">Ingresada el {searchResult.date}</span>
              </h3>
              
              <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-hecho-dark/10 -translate-y-1/2 z-0 rounded-full"></div>
                <div className="relative z-10 flex justify-between">
                  
                  {/* Step 1 */}
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-hecho-dark text-white flex items-center justify-center font-bold mb-2 shadow-sm">
                      ✓
                    </div>
                    <span className="text-sm font-medium text-hecho-dark">Pintada</span>
                  </div>

                  {/* Step 2 */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 shadow-sm ${searchResult.status === 'horno' || searchResult.status === 'lista' ? 'bg-hecho-accent text-white' : 'bg-white text-hecho-dark/30 border-2 border-hecho-dark/10'}`}>
                      {searchResult.status === 'horno' ? '🔥' : '✓'}
                    </div>
                    <span className={`text-sm font-medium ${searchResult.status === 'horno' || searchResult.status === 'lista' ? 'text-hecho-accent' : 'text-hecho-dark/40'}`}>
                      En Horno
                    </span>
                  </div>

                  {/* Step 3 */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 shadow-sm ${searchResult.status === 'lista' ? 'bg-emerald-500 text-white' : 'bg-white text-hecho-dark/30 border-2 border-hecho-dark/10'}`}>
                      🛍️
                    </div>
                    <span className={`text-sm font-medium ${searchResult.status === 'lista' ? 'text-emerald-600' : 'text-hecho-dark/40'}`}>
                      Lista
                    </span>
                  </div>

                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-12 text-center text-hecho-text/60 text-sm">
        <p>Hecho Barra de Arte & Café — Cumbayá, Quito.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
