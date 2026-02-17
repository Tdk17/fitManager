
import React from 'react';
import { mockWorkouts } from '../../services/mockData';

const WorkoutScreen: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Biblioteca de Treinos</h1>
          <p className="text-gray-400">Crie e organize programas de treinamento.</p>
        </div>
        <button className="bg-primary text-background px-6 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg shadow-primary/20">
          <i className="fa-solid fa-plus"></i>
          <span>NOVO TREINO</span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {mockWorkouts.map((workout) => (
          <div key={workout.id} className="bg-surface rounded-3xl border border-gray-800 overflow-hidden shadow-xl hover:border-gray-700 transition-all flex flex-col">
            <div className="p-6 bg-gray-900/50 border-b border-gray-800 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-white">{workout.name}</h3>
                <p className="text-xs text-gray-500 mt-1 uppercase font-bold tracking-widest">{workout.exercises.length} EXERCÍCIOS</p>
              </div>
              <div className="flex space-x-2">
                <button className="w-10 h-10 flex items-center justify-center bg-surface border border-gray-800 rounded-xl hover:text-primary transition-colors">
                  <i className="fa-solid fa-pen-to-square"></i>
                </button>
                <button className="w-10 h-10 flex items-center justify-center bg-surface border border-gray-800 rounded-xl hover:text-red-400 transition-colors">
                  <i className="fa-solid fa-trash-can"></i>
                </button>
              </div>
            </div>

            <div className="flex-1 p-6 space-y-4">
              {workout.exercises.map((ex) => (
                <div key={ex.id} className="flex items-center space-x-4 p-4 bg-gray-900/30 rounded-2xl border border-gray-800/50 group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                    {ex.sets}x
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-white">{ex.name}</p>
                    <div className="flex items-center space-x-3 mt-1 text-[11px] text-gray-500 font-bold uppercase">
                      <span>{ex.reps} reps</span>
                      <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                      <span>{ex.rest} descanso</span>
                    </div>
                  </div>
                  <i className="fa-solid fa-ellipsis-vertical text-gray-700 group-hover:text-gray-500 transition-colors px-2 cursor-pointer"></i>
                </div>
              ))}
            </div>

            <div className="p-6 bg-gray-900/20">
              <button className="w-full py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-all flex items-center justify-center space-x-2">
                <i className="fa-solid fa-link"></i>
                <span>VINCULAR A ALUNO</span>
              </button>
            </div>
          </div>
        ))}

        {/* Empty State / Add Placeholder */}
        <div className="border-2 border-dashed border-gray-800 rounded-3xl p-12 flex flex-col items-center justify-center space-y-4 text-gray-600 hover:border-primary/30 transition-all group cursor-pointer">
          <div className="w-16 h-16 rounded-full bg-gray-900 flex items-center justify-center text-3xl group-hover:scale-110 group-hover:bg-primary/10 group-hover:text-primary transition-all">
            <i className="fa-solid fa-plus"></i>
          </div>
          <div className="text-center">
            <p className="font-bold text-lg">Criar Novo Programa</p>
            <p className="text-sm">Desenvolva uma nova série do zero</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutScreen;
