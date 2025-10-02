export type TaskCategory = 'personal' | 'work' | 'health' | 'other';
export type TaskStatus = 'pending' | 'completed' | 'postponed';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  status: TaskStatus;
  createdAt: string; // ISO string
  dueDate?: string; // ISO string
  completedAt?: string; // ISO string
}

export interface UserSettings {
  name: string;
  weightKg: number;
  notifications: {
    sound: boolean;
    vibration: boolean;
  };
  silentHours: {
    enabled: boolean;
    start: string; // "HH:mm"
    end: string; // "HH:mm"
  };
}

export interface HydrationLog {
  date: string; // YYYY-MM-DD
  consumedMl: number;
}
