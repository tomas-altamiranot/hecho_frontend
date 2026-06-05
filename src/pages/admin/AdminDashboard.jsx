import React, { useState, useEffect } from 'react';
import QRCode from 'react-qr-code';
import { useAdmin } from '../../context/AdminContext';
import { LogOut, Plus, Printer } from 'lucide-react';

const AdminDashboard = () => {
  const { isAuthenticated, login, logout } = useAdmin();
  const [password, setPassword] = useState('');
  const [piezas, setPiezas] = useState([]);
  const [showNewForm, setShowNewForm] = useState(false);
  
  const [formData, setFormData] = useState({
    codigoSeguimiento: '',
    nombreCliente: '',
    telefonoCliente: '',
    tipoSoporte: 'Cerámica',
    notas: ''
  });

  const fetchPiezas = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/seguimiento');
      if (response.ok) {
        const data = await response.json();
        setPiezas(data);
      }
    } catch (err) {
      console.error('Error fetching piezas:', err);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchPiezas();
    }
  }, [isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!login(password)) alert('Contraseña incorrecta');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/seguimiento/registrar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setShowNewForm(false);
        setFormData({ codigoSeguimiento: '', nombreCliente: '', telefonoCliente: '', tipoSoporte: 'Cerámica', notas: '' });
        fetchPiezas();
        alert('¡Pieza registrada y WhatsApp enviado!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-hecho-dark text-hecho-light flex items-center justify-center font-body">
        <form onSubmit={handleLogin} className="p-8 border border-hecho-light/20 flex flex-col gap-6 w-full max-w-sm">
          <h2 className="font-display text-3xl uppercase tracking-widest text-center mb-4">Acceso Staff</h2>
          <input 
            type="password" 
            placeholder="Contraseña"
            className="bg-transparent border-b border-hecho-light/30 py-2 focus:outline-none"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button className="bg-hecho-light text-hecho-dark py-3 font-bold uppercase tracking-widest text-sm hover:opacity-80">
            Ingresar
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-hecho-bg font-body text-hecho-text p-8">
      <header className="flex justify-between items-center border-b border-hecho-dark/20 pb-6 mb-8">
        <div>
          <h1 className="font-display text-4xl uppercase tracking-widest">Hecho // Admin</h1>
          <p className="text-sm opacity-60">Gestión de Trazabilidad</p>
        </div>
        <button onClick={logout} className="flex items-center gap-2 text-sm uppercase tracking-widest hover:text-hecho-accent">
          <LogOut size={16} /> Salir
        </button>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-display text-2xl">Piezas Activas ({piezas.length})</h2>
          <button 
            onClick={() => setShowNewForm(!showNewForm)}
            className="flex items-center gap-2 bg-hecho-dark text-hecho-light px-6 py-3 text-sm uppercase tracking-widest hover:opacity-80"
          >
            {showNewForm ? 'Cancelar' : <><Plus size={16} /> Nueva Pieza</>}
          </button>
        </div>

        {showNewForm && (
          <form onSubmit={handleSubmit} className="bg-hecho-dark text-hecho-light p-8 mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <h3 className="md:col-span-2 font-display text-xl mb-4 border-b border-hecho-light/20 pb-4">Registrar Nueva Obra</h3>
            
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest opacity-60">Código (Ej. HCH-042)</label>
              <input required value={formData.codigoSeguimiento} onChange={e => setFormData({...formData, codigoSeguimiento: e.target.value})} className="bg-transparent border-b border-hecho-light/30 py-2 focus:outline-none focus:border-hecho-light" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest opacity-60">Soporte</label>
              <select value={formData.tipoSoporte} onChange={e => setFormData({...formData, tipoSoporte: e.target.value})} className="bg-hecho-dark border-b border-hecho-light/30 py-2 focus:outline-none">
                <option>Cerámica</option>
                <option>Madera</option>
                <option>Textil</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest opacity-60">Nombre Cliente</label>
              <input required value={formData.nombreCliente} onChange={e => setFormData({...formData, nombreCliente: e.target.value})} className="bg-transparent border-b border-hecho-light/30 py-2 focus:outline-none focus:border-hecho-light" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest opacity-60">Teléfono (WhatsApp)</label>
              <input required placeholder="+593..." value={formData.telefonoCliente} onChange={e => setFormData({...formData, telefonoCliente: e.target.value})} className="bg-transparent border-b border-hecho-light/30 py-2 focus:outline-none focus:border-hecho-light" />
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="w-full bg-hecho-light text-hecho-dark py-4 uppercase tracking-widest font-bold mt-4 hover:opacity-90">
                Registrar y Notificar Inicio
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {piezas.map(pieza => (
            <div key={pieza._id || pieza.codigoSeguimiento} className="border border-hecho-dark/20 p-6 flex flex-col justify-between bg-white/50">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-display text-2xl uppercase tracking-widest">{pieza.codigoSeguimiento}</h3>
                  <span className={`text-xs uppercase tracking-widest px-2 py-1 ${pieza.estado === 'Lista' ? 'bg-hecho-accent text-white' : 'bg-hecho-dark/10'}`}>
                    {pieza.estado}
                  </span>
                </div>
                <p className="text-sm opacity-70 mb-1"><strong>Cliente:</strong> {pieza.nombreCliente}</p>
                <p className="text-sm opacity-70 mb-1"><strong>Tipo:</strong> {pieza.tipoSoporte}</p>
                <p className="text-xs opacity-50 mt-4 border-t border-hecho-dark/10 pt-2">Creado: {new Date(pieza.createdAt).toLocaleDateString()}</p>
              </div>
              
              <div className="mt-6 pt-6 border-t border-hecho-dark/10 flex justify-between items-end">
                <div className="bg-white p-2">
                  <QRCode value={`https://hecho.com/admin/scan/${pieza.codigoSeguimiento}`} size={64} />
                </div>
                <button className="flex items-center gap-1 text-xs uppercase tracking-widest opacity-60 hover:text-hecho-accent">
                  <Printer size={14} /> Etiqueta
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
