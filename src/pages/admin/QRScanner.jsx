import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';

const QRScanner = () => {
  const { code } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAdmin();
  const [pieza, setPieza] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin');
      return;
    }

    fetch(`http://localhost:5000/api/seguimiento/${code}`)
      .then(res => res.json())
      .then(data => {
        setPieza(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [code, isAuthenticated, navigate]);

  const updateStatus = async (nuevoEstado) => {
    try {
      const res = await fetch(`http://localhost:5000/api/seguimiento/${code}/estado`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: nuevoEstado })
      });
      if (res.ok) {
        const data = await res.json();
        setPieza(data.pieza);
        if (nuevoEstado === 'Lista') {
          alert('¡WhatsApp de "Retiro" enviado al cliente exitosamente!');
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-8 font-body uppercase tracking-widest text-sm">Cargando...</div>;
  if (!pieza || pieza.error) return <div className="p-8 font-body text-red-500 uppercase">Pieza no encontrada</div>;

  return (
    <div className="min-h-screen bg-hecho-dark text-hecho-light font-body p-6 flex flex-col justify-center items-center">
      <div className="w-full max-w-md border border-hecho-light/20 p-8 flex flex-col gap-8">
        <div className="text-center">
          <div className="text-sm uppercase tracking-widest opacity-60 mb-2">Escaneo Exitoso</div>
          <h1 className="font-display text-5xl tracking-widest uppercase">{pieza.codigoSeguimiento}</h1>
        </div>

        <div className="space-y-2 border-y border-hecho-light/20 py-6">
          <p className="flex justify-between"><span className="opacity-60">Cliente</span> <strong>{pieza.nombreCliente}</strong></p>
          <p className="flex justify-between"><span className="opacity-60">Soporte</span> <strong>{pieza.tipoSoporte}</strong></p>
          <p className="flex justify-between items-center">
            <span className="opacity-60">Estado Actual</span> 
            <span className="bg-hecho-accent/20 text-hecho-accent px-3 py-1 text-xs uppercase tracking-widest">{pieza.estado}</span>
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-widest opacity-60 mb-4 text-center">Avanzar Proceso</p>
          <div className="grid grid-cols-1 gap-4">
            <button 
              onClick={() => updateStatus('Secando')}
              disabled={pieza.estado === 'Secando'}
              className="border border-hecho-light/30 py-4 uppercase tracking-widest text-xs hover:bg-hecho-light/10 disabled:opacity-30 transition-colors"
            >
              1. Enviar a Secado
            </button>
            <button 
              onClick={() => updateStatus('En Horno')}
              disabled={pieza.estado === 'En Horno'}
              className="border border-hecho-light/30 py-4 uppercase tracking-widest text-xs hover:bg-hecho-light/10 disabled:opacity-30 transition-colors"
            >
              2. Ingresar a Horno
            </button>
            <button 
              onClick={() => updateStatus('Lista')}
              disabled={pieza.estado === 'Lista'}
              className="bg-hecho-accent text-white py-4 uppercase tracking-widest text-xs font-bold hover:opacity-80 disabled:opacity-30 transition-opacity"
            >
              3. Marcar Lista (Notificar WPP)
            </button>
          </div>
        </div>

        <button onClick={() => navigate('/admin')} className="text-xs uppercase tracking-widest opacity-50 hover:opacity-100 text-center mt-4">
          ← Volver al Panel
        </button>
      </div>
    </div>
  );
};

export default QRScanner;
