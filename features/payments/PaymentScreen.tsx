
import React, { useState } from 'react';
import { mockPayments } from '../../services/mockData';
import { PaymentStatus } from '../../types';

const PaymentScreen: React.FC = () => {
  const [filter, setFilter] = useState<PaymentStatus | 'ALL'>('ALL');

  const filteredPayments = filter === 'ALL' 
    ? mockPayments 
    : mockPayments.filter(p => p.status === filter);

  const getStatusStyle = (status: PaymentStatus) => {
    switch(status) {
      case PaymentStatus.PAID: return 'bg-green-500/10 text-green-400 border-green-500/20';
      case PaymentStatus.PENDING: return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case PaymentStatus.OVERDUE: return 'bg-red-500/10 text-red-400 border-red-500/20';
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Financeiro</h1>
          <p className="text-gray-400">Controle de mensalidades e faturamento.</p>
        </div>
        <div className="flex items-center space-x-4 p-4 bg-surface rounded-2xl border border-gray-800">
           <div>
             <p className="text-[10px] text-gray-500 font-bold uppercase">Esperado este mês</p>
             <p className="text-xl font-bold text-primary">R$ 8.450,00</p>
           </div>
           <div className="w-px h-8 bg-gray-800"></div>
           <div>
             <p className="text-[10px] text-gray-500 font-bold uppercase">Recebido</p>
             <p className="text-xl font-bold text-white">R$ 6.100,00</p>
           </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex space-x-2 bg-surface p-1.5 rounded-2xl border border-gray-800">
        {(['ALL', ...Object.values(PaymentStatus)] as const).map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              filter === f ? 'bg-primary text-background' : 'text-gray-500 hover:text-white'
            }`}
          >
            {f === 'ALL' ? 'TODOS' : f}
          </button>
        ))}
      </div>

      <div className="bg-surface rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-900/50 text-[10px] font-bold text-gray-500 uppercase tracking-widest border-b border-gray-800">
                <th className="px-6 py-4">Aluno</th>
                <th className="px-6 py-4">Vencimento</th>
                <th className="px-6 py-4">Valor</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredPayments.map((p) => (
                <tr key={p.id} className="hover:bg-gray-900/30 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-[10px] font-bold">
                        {p.studentName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-bold">{p.studentName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm text-gray-400">
                    {p.dueDate}
                  </td>
                  <td className="px-6 py-5 font-mono font-bold text-white">
                    R$ {p.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 text-[10px] font-bold rounded-full border ${getStatusStyle(p.status)}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <button className="text-gray-500 hover:text-primary transition-colors">
                      <i className="fa-solid fa-file-invoice-dollar"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredPayments.length === 0 && (
          <div className="py-12 text-center text-gray-600 font-medium">
            Nenhum registro encontrado.
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentScreen;
