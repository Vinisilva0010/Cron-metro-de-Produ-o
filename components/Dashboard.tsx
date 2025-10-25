
import React, { useMemo } from 'react';
import { Task } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, Sector, TooltipProps } from 'recharts';
import { formatTime } from '../utils/helpers';

interface DashboardProps {
  tasks: Task[];
}

const COLORS = ['#06b6d4', '#0891b2', '#0e7490', '#155e75', '#164e63'];

const Dashboard: React.FC<DashboardProps> = ({ tasks }) => {
  const data = useMemo(() => {
    const categoryMap: { [key: string]: { duration: number; count: number } } = {};
    tasks.forEach(task => {
      const category = task.category || 'Sem Categoria';
      if (!categoryMap[category]) {
        categoryMap[category] = { duration: 0, count: 0 };
      }
      categoryMap[category].duration += task.duration;
      categoryMap[category].count += 1;
    });

    return Object.keys(categoryMap).map(category => ({
      name: category,
      'Tempo Total (min)': parseFloat((categoryMap[category].duration / 60).toFixed(2)),
      'Qtd. Tarefas': categoryMap[category].count
    }));
  }, [tasks]);

  const totalDuration = useMemo(() => tasks.reduce((acc, task) => acc + task.duration, 0), [tasks]);
  const averageDuration = tasks.length > 0 ? totalDuration / tasks.length : 0;

  if (tasks.length === 0) {
    return (
      <div className="text-center p-10 bg-gray-800 rounded-lg">
        <h2 className="text-2xl font-bold text-white mb-2">Dashboard</h2>
        <p className="text-gray-400">Nenhum dado de tarefa disponível. Complete uma tarefa para ver as estatísticas.</p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-700 p-2 border border-gray-600 rounded-md shadow-lg">
          <p className="text-cyan-400 font-bold">{`${payload[0].name}`}</p>
          <p className="text-gray-200">{`Tempo: ${payload[0].value} min`}</p>
          <p className="text-gray-200">{`Tarefas: ${payload[0].payload['Qtd. Tarefas']}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 p-4 md:p-6">
      <h2 className="text-3xl font-bold text-white text-center mb-6">Dashboard de Produtividade</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold text-gray-400">Total de Tarefas</h3>
              <p className="text-4xl font-bold text-cyan-400">{tasks.length}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold text-gray-400">Tempo Total de Produção</h3>
              <p className="text-4xl font-bold text-cyan-400">{formatTime(totalDuration)}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold text-gray-400">Tempo Médio por Tarefa</h3>
              <p className="text-4xl font-bold text-cyan-400">{formatTime(Math.round(averageDuration))}</p>
          </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-white mb-4">Tempo Gasto por Categoria (minutos)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <XAxis dataKey="name" stroke="#9ca3af" tick={{ fill: '#d1d5db' }}/>
              <YAxis stroke="#9ca3af" tick={{ fill: '#d1d5db' }} />
              <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.1)'}}/>
              <Legend wrapperStyle={{ color: '#d1d5db' }}/>
              <Bar dataKey="Tempo Total (min)" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-white mb-4">Distribuição de Tarefas por Categoria</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                dataKey="Qtd. Tarefas"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={110}
                fill="#8884d8"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name) => [`${value} tarefas`, name]}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
