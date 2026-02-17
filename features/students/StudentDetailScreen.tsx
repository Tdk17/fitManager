
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockStudents } from '../../services/mockData';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const StudentDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const student = mockStudents.find(s => s.id === id);

  if (!student) return <div>Aluno não encontrado</div>;

  return (
    <div className="space-y-8 animate-fadeIn">
      <button onClick={() => navigate('/students')} className="text-gray-400 hover:text-white flex items-center space-x-2 transition-colors">
        <i className="fa-solid fa-chevron-left"></i>
        <span>Voltar para Lista</span>
      </button>

      <header className="bg-surface p-8 rounded-3xl border border-gray-800 flex flex-col md:flex-row md:items-center gap-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
        <div className="w-24 h-24 rounded-3xl bg-gray-900 border border-gray-700 flex-shrink-0 overflow-hidden shadow-inner">
          <img src={`https://picsum.photos/seed/${student.id}/200`} alt={student.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex items-center space-x-3">
            <h1 className="text-3xl font-bold">{student.name}</h1>
            <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold rounded-full border border-green-500/20">ATIVO</span>
          </div>
          <div className="flex flex-wrap gap-4 text-gray-400 text-sm">
            <span className="flex items-center space-x-1"><i className="fa-solid fa-envelope text-primary/70"></i> <span>{student.email}</span></span>
            <span className="flex items-center space-x-1"><i className="fa-solid fa-phone text-primary/70"></i> <span>{student.phone}</span></span>
            <span className="flex items-center space-x-1"><i className="fa-solid fa-star text-primary/70"></i> <span>{student.plan}</span></span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-4 bg-gray-900 border border-gray-800 rounded-2xl hover:bg-gray-800 transition-all text-blue-400">
            <i className="fa-brands fa-whatsapp text-xl"></i>
          </button>
          <button className="p-4 bg-primary text-background rounded-2xl font-bold hover:bg-accent transition-all">
            EDITAR
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Evolution */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-surface p-8 rounded-3xl border border-gray-800 shadow-xl">
            <h3 className="text-xl font-bold mb-8 flex items-center space-x-2">
              <i className="fa-solid fa-chart-line text-primary"></i>
              <span>Evolução do Peso</span>
            </h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={student.evolution}>
                  <XAxis dataKey="date" hide />
                  <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#14141A', border: '1px solid #333', borderRadius: '12px'}}
                    itemStyle={{color: '#22C55E'}}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#22C55E" 
                    strokeWidth={4} 
                    dot={{fill: '#22C55E', r: 6, strokeWidth: 2, stroke: '#0B0B0F'}}
                    activeDot={{r: 8, stroke: '#FFFFFF', strokeWidth: 2}}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 flex justify-between items-center">
              <p className="text-gray-500 text-sm">Última atualização: {student.evolution[student.evolution.length - 1]?.date}</p>
              <button className="text-primary font-bold text-sm hover:underline">+ Nova Medição</button>
            </div>
          </div>

          <div className="bg-surface p-8 rounded-3xl border border-gray-800 shadow-xl">
            <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
              <i className="fa-solid fa-dumbbell text-primary"></i>
              <span>Treino Atual</span>
            </h3>
            {student.currentWorkoutId ? (
              <div className="p-4 bg-gray-900/50 rounded-2xl border border-gray-800 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary text-xl">
                    <i className="fa-solid fa-list-check"></i>
                  </div>
                  <div>
                    <p className="font-bold text-lg text-white">Hipertrofia A</p>
                    <p className="text-sm text-gray-500">6 Exercícios • Iniciado em Jan/24</p>
                  </div>
                </div>
                <button className="text-primary font-bold hover:underline">Alterar</button>
              </div>
            ) : (
              <div className="text-center py-8 space-y-4">
                <p className="text-gray-500">Nenhum treino vinculado a este aluno.</p>
                <button className="bg-gray-800 text-white px-6 py-2 rounded-xl text-sm font-bold">VINCULAR AGORA</button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Frequencia & History */}
        <div className="space-y-8">
          <div className="bg-surface p-8 rounded-3xl border border-gray-800 shadow-xl">
            <h3 className="text-xl font-bold mb-6">Frequência Semanal</h3>
            <div className="flex justify-between items-center">
              {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((day, i) => (
                <div key={i} className="flex flex-col items-center space-y-2">
                  <span className="text-[10px] text-gray-600 font-bold">{day}</span>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${i < 3 ? 'bg-primary text-background' : 'bg-gray-900 text-gray-700'}`}>
                    {i < 3 ? <i className="fa-solid fa-check text-xs"></i> : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface p-8 rounded-3xl border border-gray-800 shadow-xl">
            <h3 className="text-xl font-bold mb-6">Próxima Aula</h3>
            <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20 space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-primary font-bold uppercase">AMANHÃ</p>
                  <p className="text-lg font-bold">08:00 AM</p>
                </div>
                <div className="bg-primary text-background p-2 rounded-lg">
                  <i className="fa-solid fa-calendar-day"></i>
                </div>
              </div>
              <p className="text-sm text-gray-400">Duração: 60 min</p>
            </div>
            <button className="w-full mt-4 py-3 bg-gray-900 border border-gray-800 rounded-xl text-sm font-bold text-gray-400 hover:text-white transition-all">
              VER HISTÓRICO COMPLETO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailScreen;
