
import { Task } from '../types';

// Add declarations for jsPDF and autoTable to the window object for TypeScript
declare global {
  interface Window {
    jspdf: any;
  }
}

export const formatTime = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map(v => v < 10 ? "0" + v : v)
    .join(":");
};

export const exportToCsv = (tasks: Task[]) => {
  if (tasks.length === 0) {
    alert("Nenhuma tarefa para exportar.");
    return;
  }
  const headers = "ID,Nome da Tarefa,Categoria,Início,Fim,Duração (segundos)\n";
  const rows = tasks.map(task => 
    [
      task.id,
      `"${task.name.replace(/"/g, '""')}"`,
      `"${task.category.replace(/"/g, '""')}"`,
      new Date(task.startTime).toLocaleString(),
      new Date(task.endTime).toLocaleString(),
      task.duration
    ].join(',')
  ).join('\n');

  const csvContent = headers + rows;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement("a");
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "zanvexis_relatorio_tarefas.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};


export const exportToPdf = (tasks: Task[]) => {
  if (tasks.length === 0) {
    alert("Nenhuma tarefa para exportar.");
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.text("Zanvexis - Relatório de Tarefas", 14, 16);
  (doc as any).autoTable({
    startY: 22,
    head: [['Nome da Tarefa', 'Categoria', 'Início', 'Duração']],
    body: tasks.map(task => [
      task.name,
      task.category,
      new Date(task.startTime).toLocaleTimeString(),
      formatTime(task.duration),
    ]),
    theme: 'grid',
    headStyles: { fillColor: [8, 145, 178] },
  });

  doc.save('zanvexis_relatorio_tarefas.pdf');
};
