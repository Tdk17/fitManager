
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const RegisterScreen: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.name.length < 3) return setError('Nome muito curto');
    if (!formData.email.includes('@')) return setError('E-mail inválido');
    if (formData.phone.length < 10) return setError('Telefone inválido');
    if (formData.password.length < 6) return setError('Senha mínima de 6 caracteres');
    if (formData.password !== formData.confirmPassword) return setError('As senhas não coincidem');

    setLoading(true);
    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-background">
      <div className="w-full max-w-lg p-8 space-y-8 bg-surface rounded-2xl border border-gray-800 shadow-2xl">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight">Comece sua <span className="text-primary">Jornada</span></h2>
          <p className="mt-2 text-gray-400">Preencha os dados para criar sua conta de Personal</p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={handleRegister}>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Nome Completo</label>
            <input
              type="text"
              required
              className="block w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              placeholder="Ex: Marcus Vinícius"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">E-mail</label>
              <input
                type="email"
                required
                className="block w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="marcus@email.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">WhatsApp</label>
              <input
                type="tel"
                required
                className="block w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="(11) 99999-9999"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Senha</label>
              <input
                type="password"
                required
                className="block w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Confirmar</label>
              <input
                type="password"
                required
                className="block w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              />
            </div>
          </div>

          {error && (
            <div className="p-3 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 mt-6 font-bold rounded-xl text-background bg-primary hover:bg-accent transition-all shadow-lg shadow-primary/20"
          >
            {loading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : 'CRIAR MINHA CONTA'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500">
          Já tem conta? <Link to="/login" className="text-primary font-bold">Faça login</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterScreen;
