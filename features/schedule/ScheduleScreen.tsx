
import React, { useState } from 'react';
import { mockSessions } from '../../services/mockData';
import { SessionStatus } from '../../types';

const ScheduleScreen: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState(20); // Simulating today is 20th
  
  const statusConfig = {
    [SessionStatus.SCHEDULED]: { color: 'text-blue-400', bg: 'bg-blue-400/10', icon: 'fa-calendar' },
    [SessionStatus.CONFIRMED]: { color: 'text-primary', bg: 'bg-primary/10', icon: 'fa-check-double' },
    [SessionStatus.COMPLETED]: { color: 'text-gray-500', bg: 'bg-gray-800', icon: 'fa-circle-check' },
    [SessionStatus.CANCELLED]: { color: 'text-red-400', bg: 'bg-red-400/10', icon: 'fa-xmark' },
    [SessionStatus.MISSED]: { color: 'text-orange-400', bg: 'bg-orange-400/10', icon: 'fa-circle-exclamation' },
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Agenda Semanal</h1>
          <p className="text-gray-400">Gerencie seus horários e aulas.</p>
        </div>
        <button className="bg-primary text-background px-6 py-3 rounded-xl font-bold flex items-center space-x-2">
          <i className="fa-solid fa-calendar-plus"></i>
          <span>NOVO AGENDAMENTO</span>
        </button>
      </header>

      {/* Week Strip */}
      <div className="bg-surface p-4 rounded-3xl border border-gray-800 flex justify-between gap-2 overflow-x-auto">
        {[18, 19, 20, 21, 22, 23, 24].map((day, i) => {
          const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
          const isActive = selectedDay === day;
          return (
            <button 
              key={day} 
              onClick={() => setSelectedDay(day)}
              className={`flex flex-col items-center justify-center min-w-[50px] py-4 px-2 rounded-2xl transition-all ${
                isActive ? 'bg-primary text-background shadow-lg shadow-primary/30 scale-105' : 'hover:bg-gray-800'
              }`}
            >
              <span className={`text-[10px] font-bold uppercase ${isActive ? 'text-background/70' : 'text-gray-500'}`}>{days[i]}</span>
              <span className="text-xl font-bold mt-1">{day}</span>
              {i === 2 && !isActive && <div className="w-1 h-1 bg-primary rounded-full mt-1"></div>}
            </button>
          );
        })}
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-bold flex items-center space-x-2 text-gray-400">
          <i className="fa-solid fa-clock"></i>
          <span>Aulas de Hoje</span>
        </h3>

        <div className="space-y-4">
          {mockSessions.map((session) => {
            const config = statusConfig[session.status];
            return (
              <div key={session.id} className="bg-surface p-6 rounded-3xl border border-gray-800 hover:border-gray-700 transition-all flex items-center gap-6 shadow-sm">
                <div className="text-center min-w-[60px]">
                  <p className="text-xl font-bold">{session.time}</p>
                  <p className="text-[10px] text-gray-500 font-bold">{session.durationMinutes} min</p>
                </div>
                
                <div className="w-px h-12 bg-gray-800"></div>

                <div className="flex-1">
                  <h4 className="font-bold text-lg">{session.studentName}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${config.bg} ${config.color}`}>
                      <i className={`fa-solid ${config.icon}`}></i>
                      <span>{session.status}</span>
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="p-3 bg-gray-900 text-primary border border-gray-800 rounded-xl hover:bg-gray-800 transition-all">
                    <i className="fa-brands fa-whatsapp"></i>
                  </button>
                  <button className="p-3 bg-gray-900 text-gray-400 border border-gray-800 rounded-xl hover:bg-gray-800 transition-all">
                    <i className="fa-solid fa-ellipsis-vertical"></i>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ScheduleScreen;
