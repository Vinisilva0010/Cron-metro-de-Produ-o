
export interface Task {
  id: string;
  name: string;
  category: string;
  startTime: number;
  endTime: number;
  duration: number; // in seconds
}

export type View = 'HOME' | 'HISTORY' | 'DASHBOARD';
