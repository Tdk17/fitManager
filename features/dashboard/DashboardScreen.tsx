
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useNavigate } from 'react-router-dom';

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Fev', value: 4500 },
  { name: 'Mar', value: 3800 },
  { name: 'Abr', value: 5200 },
  { name: 'Mai', value: 6100 },
];

const DashboardScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Olá, <span className="text-primary">Marcus</span></h1>
          <p className="text-gray-400">Aqui está o resumo do seu negócio hoje.</p>
        </div>
        <div className="hidden sm:block">
          <div className="w-12 h-12 rounded-full border-2 border-primary p-0.5">
            <img src="https://picsum.photos/100/100" alt="Profile" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Alunos Ativos', value: '24', icon: 'fa-users', color: 'text-blue-400' },
          { label: 'Aulas na Semana', value: '18', icon: 'fa-calendar-check', color: 'text-primary' },
          { label: 'Pendentes', value: 'R$ 450', icon: 'fa-clock-rotate-left', color: 'text-orange-400' },
          { label: 'Receita Mês', value: 'R$ 6.1k', icon: 'fa-hand-holding-dollar', color: 'text-green-400' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-surface p-5 rounded-2xl border border-gray-800 shadow-sm hover:border-gray-700 transition-all">
            <div className={`w-10 h-10 mb-3 rounded-xl bg-gray-900 flex items-center justify-center ${stat.color}`}>
              <i className={`fa-solid ${stat.icon}`}></i>
            </div>
            <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-surface p-6 rounded-2xl border border-gray-800">
          <h3 className="text-lg font-bold mb-6">Receita Mensal</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#999'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#999'}} />
                <Tooltip 
                  cursor={{fill: 'transparent'}} 
                  contentStyle={{backgroundColor: '#14141A', border: '1px solid #333', borderRadius: '8px'}}
                  itemStyle={{color: '#22C55E'}}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#22C55E' : '#1F2937'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-surface p-6 rounded-2xl border border-gray-800 flex flex-col justify-between">
          <h3 className="text-lg font-bold mb-4">Ações Rápidas</h3>
          <div className="space-y-4">
            <button 
              onClick={() => navigate('/students')}
              className="w-full flex items-center justify-between p-4 bg-gray-900 hover:bg-gray-800 rounded-xl transition-all border border-transparent hover:border-primary/30"
            >
              <div className="flex items-center space-x-3">
                <i className="fa-solid fa-user-plus text-primary"></i>
                <span className="font-medium">Novo Aluno</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-600 text-xs"></i>
            </button>
            <button 
              onClick={() => navigate('/schedule')}
              className="w-full flex items-center justify-between p-4 bg-gray-900 hover:bg-gray-800 rounded-xl transition-all border border-transparent hover:border-blue-400/30"
            >
              <div className="flex items-center space-x-3">
                <i className="fa-solid fa-calendar-plus text-blue-400"></i>
                <span className="font-medium">Agendar Aula</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-600 text-xs"></i>
            </button>
            <button 
              onClick={() => navigate('/payments')}
              className="w-full flex items-center justify-between p-4 bg-gray-900 hover:bg-gray-800 rounded-xl transition-all border border-transparent hover:border-orange-400/30"
            >
              <div className="flex items-center space-x-3">
                <i className="fa-solid fa-receipt text-orange-400"></i>
                <span className="font-medium">Registrar Pagamento</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-600 text-xs"></i>
            </button>
          </div>
          <div className="mt-8 p-4 bg-primary/10 rounded-xl border border-primary/20">
            <p className="text-sm font-bold text-primary">Upgrade para Platinum</p>
            <p className="text-xs text-gray-400 mt-1">Libere treinos personalizados por IA.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;
