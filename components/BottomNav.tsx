
import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { name: 'Dash', path: '/dashboard', icon: 'fa-gauge-high' },
  { name: 'Alunos', path: '/students', icon: 'fa-users' },
  { name: 'Agenda', path: '/schedule', icon: 'fa-calendar-days' },
  { name: 'Treinos', path: '/workouts', icon: 'fa-dumbbell' },
];

const BottomNav: React.FC = () => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-800 flex justify-around items-center h-16 px-2 z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-full h-full space-y-1 ${
              isActive ? 'text-primary' : 'text-gray-500'
            }`
          }
        >
          <i className={`fa-solid ${item.icon} text-lg`}></i>
          <span className="text-[10px] font-medium uppercase tracking-wider">{item.name}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
