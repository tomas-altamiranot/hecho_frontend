import React from 'react';
import Hero from './sections/Hero';
import Experience from './sections/Experience';
import Gallery from './sections/Gallery';
import BarCafe from './sections/BarCafe';
import Agenda from './sections/Agenda';
import Tracker from './sections/Tracker';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-hecho-bg font-body text-hecho-text selection:bg-hecho-dark selection:text-hecho-light">
      <Hero />
      <Experience />
      <Gallery />
      <BarCafe />
      <Agenda />
      <Tracker />
      
      {/* Footer Minimalist */}
      <footer className="py-12 px-8 text-center text-xs uppercase tracking-widest opacity-40">
        Hecho — Estudio & Café. Cumbayá, EC.
      </footer>
    </div>
  );
};

export default LandingPage;
