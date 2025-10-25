
import React from 'react';
import { Task } from '../types';
import { formatTime, exportToCsv, exportToPdf } from '../utils/helpers';
import { DownloadIcon } from './icons';

interface TaskHistoryProps {
  tasks: Task[];
}

const TaskHistory: React.FC<TaskHistoryProps> = ({ tasks }) => {
  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-white mb-4 sm:mb-0">Histórico de Tarefas</h2>
        <div className="flex space-x-2">
            <button 
                onClick={() => exportToCsv(tasks)}
                className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
            >
                <DownloadIcon />
                Exportar CSV
            </button>
            <button 
                onClick={() => exportToPdf(tasks)}
                className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
            >
                <DownloadIcon />
                Exportar PDF
            </button>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          {tasks.length > 0 ? (
            <table className="w-full text-left text-gray-300">
              <thead className="bg-gray-700/50 text-xs text-gray-400 uppercase tracking-wider">
                <tr>
                  <th scope="col" className="px-6 py-3">Tarefa</th>
                  <th scope="col" className="px-6 py-3">Categoria</th>
                  <th scope="col" className="px-6 py-3">Data</th>
                  <th scope="col" className="px-6 py-3 text-right">Duração</th>
                </tr>
              </thead>
              <tbody>
                {tasks.slice().reverse().map((task) => (
                  <tr key={task.id} className="bg-gray-800 border-b border-gray-700 hover:bg-gray-700/50">
                    <td className="px-6 py-4 font-medium text-white whitespace-nowrap">{task.name}</td>
                    <td className="px-6 py-4">{task.category}</td>
                    <td className="px-6 py-4">{new Date(task.endTime).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right font-mono">{formatTime(task.duration)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center p-10">
              <p className="text-gray-400">Nenhuma tarefa completada ainda.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskHistory;
