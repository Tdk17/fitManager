
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: 'fa-gauge-high' },
  { name: 'Alunos', path: '/students', icon: 'fa-users' },
  { name: 'Agenda', path: '/schedule', icon: 'fa-calendar-days' },
  { name: 'Pagamentos', path: '/payments', icon: 'fa-credit-card' },
  { name: 'Treinos', path: '/workouts', icon: 'fa-dumbbell' },
];

const Sidebar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuth');
    navigate('/login');
  };

  return (
    <aside className="hidden md:flex flex-col w-64 bg-surface border-r border-gray-800 p-6 space-y-8">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
          <i className="fa-solid fa-bolt text-background text-xl"></i>
        </div>
        <span className="text-xl font-bold tracking-tight">FitManager <span className="text-primary">Pro</span></span>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                isActive ? 'bg-primary/10 text-primary border-l-4 border-primary' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <i className={`fa-solid ${item.icon} w-5`}></i>
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="pt-6 border-t border-gray-800">
        <button 
          onClick={handleLogout}
          className="flex items-center space-x-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <i className="fa-solid fa-right-from-bracket w-5"></i>
          <span className="font-medium">Sair</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
