
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockStudents } from '../../services/mockData';

const StudentListScreen: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredStudents = mockStudents.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Seus Alunos</h1>
          <p className="text-gray-400">Gerencie todos os seus pupilos em um só lugar.</p>
        </div>
        <button className="flex items-center justify-center space-x-2 bg-primary text-background px-6 py-3 rounded-xl font-bold hover:bg-accent transition-all shadow-lg shadow-primary/20">
          <i className="fa-solid fa-plus"></i>
          <span>ADICIONAR ALUNO</span>
        </button>
      </div>

      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500">
          <i className="fa-solid fa-magnifying-glass"></i>
        </span>
        <input
          type="text"
          placeholder="Buscar aluno por nome..."
          className="w-full pl-12 pr-4 py-4 bg-surface border border-gray-800 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredStudents.map((student) => (
          <div 
            key={student.id} 
            onClick={() => navigate(`/students/${student.id}`)}
            className="group bg-surface p-6 rounded-2xl border border-gray-800 hover:border-primary transition-all cursor-pointer relative overflow-hidden shadow-xl"
          >
            <div className="absolute top-0 right-0 p-4">
              <span className={`px-2 py-1 text-[10px] font-bold rounded-full ${
                student.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {student.status === 'ACTIVE' ? 'ATIVO' : 'INATIVO'}
              </span>
            </div>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center overflow-hidden">
                <img src={`https://picsum.photos/seed/${student.id}/200`} alt={student.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{student.name}</h3>
                <p className="text-sm text-gray-500">{student.plan}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-800">
              <div className="space-y-1">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Peso Atual</p>
                <p className="text-lg font-bold">{student.evolution[student.evolution.length - 1]?.weight || '--'} kg</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Gordura</p>
                <p className="text-lg font-bold">{student.evolution[student.evolution.length - 1]?.bodyFat || '--'}%</p>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center text-gray-400">
              <span className="text-xs">Ver perfil detalhado</span>
              <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </div>
          </div>
        ))}

        {filteredStudents.length === 0 && (
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="text-5xl text-gray-800">
              <i className="fa-solid fa-users-slash"></i>
            </div>
            <p className="text-gray-500 font-medium">Nenhum aluno encontrado para "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentListScreen;
