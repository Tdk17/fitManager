
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Mock auth logic
    setTimeout(() => {
      if (email && password.length >= 6) {
        localStorage.setItem('isAuth', 'true');
        onLogin();
        navigate('/dashboard');
      } else {
        setError('Credenciais inválidas. Verifique seu e-mail e senha.');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-background">
      <div className="w-full max-w-md p-8 space-y-8 bg-surface rounded-2xl border border-gray-800 shadow-2xl">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-primary rounded-2xl shadow-[0_0_20px_rgba(34,197,94,0.4)]">
            <i className="fa-solid fa-bolt text-background text-3xl"></i>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">FitManager <span className="text-primary">Pro</span></h2>
          <p className="mt-2 text-gray-400">Entre para gerenciar seu império fitness</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">E-mail</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                  <i className="fa-solid fa-envelope"></i>
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                  placeholder="seu@email.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Senha</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                  <i className="fa-solid fa-lock"></i>
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg animate-pulse">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent font-bold rounded-xl text-background bg-primary hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all disabled:opacity-50"
          >
            {loading ? (
              <i className="fa-solid fa-circle-notch fa-spin"></i>
            ) : (
              'ENTRAR'
            )}
          </button>
        </form>

        <div className="text-center space-y-2">
          <Link to="/register" className="block text-sm font-medium text-primary hover:text-accent">
            Não tem uma conta? Crie agora
          </Link>
          <a href="#" className="block text-sm text-gray-500 hover:text-gray-300">
            Esqueceu sua senha?
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
