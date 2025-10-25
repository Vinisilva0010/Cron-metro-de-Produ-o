import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Task, View } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import Header from './components/Header';
import Footer from './components/Footer';
import TaskHistory from './components/TaskHistory';
import Dashboard from './components/Dashboard';
import { formatTime } from './utils/helpers';
import { PlayIcon, PauseIcon, StopIcon, HomeIcon, HistoryIcon, ChartBarIcon } from './components/icons';

const App: React.FC = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('zanvexis-tasks', []);
  const [activeTask, setActiveTask] = useState<{ name: string; category: string; startTime: number } | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [view, setView] = useState<View>('HOME');
  
  const timerRef = useRef<number | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);
  
  useEffect(() => {
    if (activeTask && !isPaused) {
      startTimer();
    } else {
      stopTimer();
    }
    return () => stopTimer();
  }, [activeTask, isPaused, startTimer, stopTimer]);


  const handleStartTask = (name: string, category: string) => {
    if (!name.trim()) {
        alert("O nome da tarefa não pode estar vazio.");
        return;
    }
    setElapsedTime(0);
    setIsPaused(false);
    setActiveTask({
      name,
      category: category || "Geral",
      startTime: Date.now(),
    });
  };

  const handlePauseResume = () => {
    setIsPaused(prev => !prev);
  };

  const handleStopTask = () => {
    if (!activeTask) return;
    const endTime = Date.now();
    const completedTask: Task = {
      id: `task-${Date.now()}`,
      name: activeTask.name,
      category: activeTask.category,
      startTime: activeTask.startTime,
      endTime: endTime,
      duration: elapsedTime,
    };
    setTasks(prevTasks => [...prevTasks, completedTask]);
    setActiveTask(null);
    setElapsedTime(0);
  };
  
  const ActiveTimer: React.FC = () => {
    if (!activeTask) return null;
    
    return (
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-6 bg-gray-800 rounded-2xl shadow-2xl shadow-cyan-500/10 border border-gray-700">
            <div className="text-center">
                <p className="text-lg text-gray-400">{activeTask.category}</p>
                <h2 className="text-3xl md:text-4xl font-bold text-white my-2">{activeTask.name}</h2>
            </div>
            <div className="my-8 font-mono text-7xl md:text-8xl tracking-widest text-cyan-300">
                {formatTime(elapsedTime)}
            </div>
            <div className="flex space-x-4">
                <button
                    onClick={handlePauseResume}
                    className="flex items-center justify-center w-28 h-16 bg-yellow-500 hover:bg-yellow-400 text-white font-bold rounded-lg text-lg transition duration-200"
                    aria-label={isPaused ? "Resume Timer" : "Pause Timer"}
                >
                    {isPaused ? <PlayIcon className="w-8 h-8"/> : <PauseIcon className="w-8 h-8"/>}
                    <span className="ml-2">{isPaused ? 'Continuar' : 'Pausar'}</span>
                </button>
                <button
                    onClick={handleStopTask}
                    className="flex items-center justify-center w-28 h-16 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg text-lg transition duration-200"
                    aria-label="Stop Timer"
                >
                    <StopIcon className="w-8 h-8" />
                    <span className="ml-2">Parar</span>
                </button>
            </div>
        </div>
    );
  };

  const TaskForm: React.FC = () => {
      const [name, setName] = useState('');
      const [category, setCategory] = useState('Usinagem');
      const uniqueCategories = [...new Set(tasks.map(t => t.category))];

      return (
          <form onSubmit={(e) => { e.preventDefault(); handleStartTask(name, category); }}
              className="w-full max-w-md mx-auto bg-gray-800 p-8 rounded-2xl shadow-2xl shadow-cyan-500/10 border border-gray-700 space-y-6">
              <h2 className="text-3xl font-bold text-white text-center">Iniciar Nova Tarefa</h2>
              <div>
                  <label htmlFor="task-name" className="block text-sm font-medium text-gray-300 mb-2">Nome da Tarefa</label>
                  <input
                      id="task-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Montagem do componente X"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      required
                  />
              </div>
              <div>
                  <label htmlFor="task-category" className="block text-sm font-medium text-gray-300 mb-2">Categoria</label>
                  <select
                      id="task-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                      <option>Usinagem</option>
                      <option>Montagem</option>
                      <option>Acabamento</option>
                      <option>Inspeção</option>
                      {uniqueCategories.filter(c => !['Usinagem', 'Montagem', 'Acabamento', 'Inspeção'].includes(c)).map(c => <option key={c}>{c}</option>)}
                  </select>
              </div>
              <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-4 rounded-lg text-xl transition duration-200 shadow-lg shadow-cyan-600/20"
              >
                  <PlayIcon className="w-8 h-8"/>
                  Iniciar Tarefa
              </button>
          </form>
      );
  };
  
  const renderView = () => {
    switch(view) {
      case 'HISTORY': return <TaskHistory tasks={tasks} />;
      case 'DASHBOARD': return <Dashboard tasks={tasks} />;
      case 'HOME':
      default:
        return activeTask ? <ActiveTimer /> : <TaskForm />;
    }
  };

  const NavButton: React.FC<{ targetView: View; icon: React.ReactNode; label: string }> = ({ targetView, icon, label }) => {
    const isActive = view === targetView;
    return (
        <button
            onClick={() => setView(targetView)}
            className={`flex flex-col items-center justify-center flex-1 py-2 px-1 text-sm rounded-md transition-colors duration-200 ${isActive ? 'text-cyan-400 bg-cyan-900/50' : 'text-gray-400 hover:bg-gray-700'}`}
        >
            {icon}
            <span className="mt-1">{label}</span>
        </button>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
        {renderView()}
      </main>
      
      <nav className="sticky bottom-0 bg-gray-800/80 backdrop-blur-sm border-t border-gray-700 shadow-lg">
        <div className="container mx-auto flex justify-around max-w-3xl p-2 gap-2">
            <NavButton targetView="HOME" icon={<HomeIcon />} label="Início"/>
            <NavButton targetView="HISTORY" icon={<HistoryIcon />} label="Histórico"/>
            <NavButton targetView="DASHBOARD" icon={<ChartBarIcon />} label="Dashboard"/>
        </div>
      </nav>
      <Footer />
    </div>
  );
};

export default App;
