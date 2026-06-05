import React, { useState } from 'react';
import { Loader2, CheckCircle2, Circle } from 'lucide-react';

const Tracker = () => {
  const [codigoSeguimiento, setCodigoSeguimiento] = useState('');
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    if (codigoSeguimiento.trim() === '') return;
    
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch(`http://localhost:5000/api/seguimiento/${codigoSeguimiento}`);
      if (res.ok) {
        const data = await res.json();
        setResultado(data);
      } else {
        setResultado(null);
        setError('Código no encontrado. Verifica tu ticket.');
      }
    } catch (err) {
      setError('Error de conexión con el taller.');
    } finally {
      setLoading(false);
    }
  };

  const getStepStatus = (stepName) => {
    if (!resultado) return 'pending';
    const states = ['Intervención', 'Secando', 'En Horno', 'Lista'];
    const currentIndex = states.indexOf(resultado.estado);
    const stepIndex = states.indexOf(stepName);
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
  };

  return (
    <section id="rastrea" className="py-32 px-8 md:px-16 bg-hecho-dark text-hecho-bg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24">
        
        {/* Calendar Box */}
        <div>
          <h2 className="font-display text-4xl mb-6">Reservas</h2>
          <p className="opacity-70 mb-12 max-w-sm">Asegura tu mesa en el estudio. Selecciona fecha y hora de visita.</p>
          <div className="w-full aspect-[4/3] border border-hecho-light/20 flex flex-col items-center justify-center p-8 hover:border-hecho-light/40 transition-colors cursor-pointer group">
            <span className="opacity-40 uppercase tracking-widest text-sm mb-4">Próximamente</span>
            <button className="border-b border-hecho-light pb-1 uppercase tracking-widest text-sm group-hover:text-hecho-accent group-hover:border-hecho-accent transition-colors">
              Abrir Módulo de Reservas
            </button>
          </div>
        </div>

        {/* Tracker Form */}
        <div>
          <h2 className="font-display text-4xl mb-6">Rastrear Obra</h2>
          <p className="opacity-70 mb-12 max-w-sm">Ingresa el código asignado para verificar el estado de tu pieza en nuestros hornos.</p>
          
          <form onSubmit={handleTrack} className="flex flex-col gap-6 mb-12">
            <input 
              type="text" 
              value={codigoSeguimiento}
              onChange={(e) => setCodigoSeguimiento(e.target.value.toUpperCase())}
              placeholder="CÓDIGO (EJ. HCH-001)" 
              className="w-full bg-transparent border-b border-hecho-light/30 px-0 py-4 text-xl uppercase tracking-widest placeholder:text-hecho-light/20 focus:outline-none focus:border-hecho-accent transition-colors"
            />
            <div className="flex items-center gap-4 mt-4">
              <button disabled={loading} type="submit" className="self-start border border-hecho-accent text-hecho-accent px-8 py-3 text-sm uppercase tracking-widest hover:bg-hecho-accent hover:text-hecho-dark transition-colors disabled:opacity-50">
                {loading ? 'Consultando...' : 'Consultar Estado'}
              </button>
              {error && <span className="text-red-400 text-sm uppercase tracking-widest">{error}</span>}
            </div>
          </form>

          {/* Premium Timeline Result */}
          {resultado && (
            <div className="border border-hecho-light/30 p-8 bg-hecho-dark/50 backdrop-blur-sm shadow-xl">
              <div className="flex justify-between items-baseline mb-8 border-b border-hecho-light/20 pb-4">
                <span className="font-display text-3xl uppercase tracking-widest text-hecho-accent">{resultado.codigoSeguimiento}</span>
                <div className="text-right">
                  <span className="block text-xs uppercase tracking-widest opacity-50">Artista</span>
                  <span className="text-sm font-bold uppercase tracking-widest">{resultado.nombreCliente}</span>
                </div>
              </div>
              
              <div className="relative pl-6 space-y-8 before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-hecho-light/20 before:to-transparent">
                
                {/* Step 1 */}
                <div className="relative flex items-center gap-6">
                  <div className={`absolute -left-[35px] bg-hecho-dark p-1 rounded-full ${getStepStatus('Intervención') === 'completed' ? 'text-hecho-accent' : 'text-hecho-light/20'}`}>
                    {getStepStatus('Intervención') === 'completed' ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                  </div>
                  <div className={`transition-opacity ${getStepStatus('Intervención') === 'completed' ? 'opacity-40' : 'opacity-100 text-hecho-accent'}`}>
                    <span className="text-xs uppercase tracking-widest block mb-1">Fase 1</span>
                    <span className={`font-display text-2xl ${getStepStatus('Intervención') === 'completed' ? 'line-through' : ''}`}>Intervención</span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-center gap-6">
                  <div className={`absolute -left-[35px] bg-hecho-dark p-1 rounded-full ${getStepStatus('Secando') === 'completed' ? 'text-hecho-accent' : getStepStatus('Secando') === 'active' ? 'text-hecho-light animate-pulse' : 'text-hecho-light/20'}`}>
                    {getStepStatus('Secando') === 'completed' ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                  </div>
                  <div className={`transition-opacity ${getStepStatus('Secando') === 'completed' ? 'opacity-40' : getStepStatus('Secando') === 'active' ? 'text-hecho-accent' : 'opacity-30'}`}>
                    <span className="text-xs uppercase tracking-widest block mb-1">Fase 2</span>
                    <span className="font-display text-2xl">Secado Controlado</span>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex items-center gap-6">
                  <div className={`absolute -left-[35px] bg-hecho-dark p-1 rounded-full ${getStepStatus('En Horno') === 'completed' ? 'text-hecho-accent' : getStepStatus('En Horno') === 'active' ? 'text-hecho-accent animate-pulse' : 'text-hecho-light/20'}`}>
                    {getStepStatus('En Horno') === 'completed' ? <CheckCircle2 size={20} /> : getStepStatus('En Horno') === 'active' ? <Loader2 className="animate-spin" size={20} /> : <Circle size={20} />}
                  </div>
                  <div className={`transition-opacity ${getStepStatus('En Horno') === 'completed' ? 'opacity-40' : getStepStatus('En Horno') === 'active' ? 'text-hecho-accent' : 'opacity-30'}`}>
                    <span className="text-xs uppercase tracking-widest block mb-1">Fase 3</span>
                    <span className="font-display text-2xl">Cocción en Horno</span>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative flex items-center gap-6">
                  <div className={`absolute -left-[35px] bg-hecho-dark p-1 rounded-full ${getStepStatus('Lista') === 'active' || getStepStatus('Lista') === 'completed' ? 'text-hecho-accent' : 'text-hecho-light/20'}`}>
                    {getStepStatus('Lista') === 'active' || getStepStatus('Lista') === 'completed' ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                  </div>
                  <div className={`transition-opacity ${getStepStatus('Lista') === 'active' || getStepStatus('Lista') === 'completed' ? 'text-hecho-accent font-bold' : 'opacity-30'}`}>
                    <span className="text-xs uppercase tracking-widest block mb-1">Fase Final</span>
                    <span className="font-display text-2xl">Lista para Entrega</span>
                  </div>
                </div>

              </div>
              
              {resultado.estado === 'Lista' && (
                <div className="mt-8 pt-6 border-t border-hecho-light/20 text-center">
                  <p className="text-sm uppercase tracking-widest text-hecho-accent">¡Tu pieza te espera en Cumbayá!</p>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default Tracker;
