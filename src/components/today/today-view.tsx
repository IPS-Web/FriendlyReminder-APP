"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HydrationTracker } from '@/components/hydration/hydration-tracker';
import { TaskList } from '@/components/tasks/task-list';
import type { Task, UserSettings, HydrationLog } from '@/lib/types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';

export function TodayView() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [hydrationLog, setHydrationLog] = useState<HydrationLog[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [greeting, setGreeting] = useState("Hola!");

  useEffect(() => {
    setIsClient(true);
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) setTasks(JSON.parse(storedTasks));
    
    const storedSettings = localStorage.getItem('settings');
    if (storedSettings) setSettings(JSON.parse(storedSettings));

    const storedHydrationLog = localStorage.getItem('hydration-log');
    if (storedHydrationLog) {
      try {
        const parsedLog: HydrationLog[] = JSON.parse(storedHydrationLog);
        const todayString = format(new Date(), 'yyyy-MM-dd');
        const todaysLog = parsedLog.filter(l => l.date === todayString);
        
        // Only update if the stored log is different, to avoid re-renders
        if (JSON.stringify(todaysLog) !== JSON.stringify(parsedLog)) {
          localStorage.setItem('hydration-log', JSON.stringify(todaysLog));
        }
        setHydrationLog(todaysLog);

      } catch (e) {
        localStorage.setItem('hydration-log', '[]');
        setHydrationLog([]);
      }
    }


    const hour = new Date().getHours();
    let newGreeting = "Buenas noches";
    if (hour < 12) {
        newGreeting = "Buenos días";
    } else if (hour < 20) {
        newGreeting = "Buenas tardes";
    }
    
    if(storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        if(parsedSettings.name) {
            newGreeting += `, ${parsedSettings.name}!`;
        } else {
            newGreeting += `!`;
        }
    } else {
        newGreeting += `!`;
    }
    setGreeting(newGreeting);

  }, []);
  
  const handleTasksChange = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem('tasks', JSON.stringify(newTasks));
  }

  const handleHydrationChange = (newLog: HydrationLog[]) => {
    setHydrationLog(newLog);
    localStorage.setItem('hydration-log', JSON.stringify(newLog));
  }
  
  if (!isClient) {
    return (
        <div className="space-y-8">
            <div>
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-4 w-48 mt-2" />
            </div>
            <Card>
                <CardHeader><CardTitle><Skeleton className="h-6 w-56" /></CardTitle></CardHeader>
                <CardContent><Skeleton className="h-32 w-full" /></CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle><Skeleton className="h-6 w-48" /></CardTitle></CardHeader>
                <CardContent><Skeleton className="h-24 w-full" /></CardContent>
            </Card>
        </div>
    );
  }
  
  const today = new Date();
  const todayString = format(today, 'yyyy-MM-dd');

  const todaysTasks = tasks.filter(task => task.dueDate && format(new Date(task.dueDate), 'yyyy-MM-dd') === todayString && task.status === 'pending');
  const waterGoal = settings ? settings.weightKg * 35 : 2000;
  
  const todayHydration = hydrationLog.find(log => log.date === todayString) || { date: todayString, consumedMl: 0 };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">{greeting}</h1>
        <p className="text-muted-foreground capitalize">{format(today, "eeee, d 'de' MMMM", { locale: es })}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Progreso de Hidratación</CardTitle>
        </CardHeader>
        <CardContent>
          <HydrationTracker 
            goal={waterGoal} 
            current={todayHydration.consumedMl} 
            log={hydrationLog}
            onLogChange={handleHydrationChange}
          />
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Tareas para Hoy</CardTitle>
        </CardHeader>
        <CardContent>
          {todaysTasks.length > 0 ? (
            <TaskList
                tasks={tasks.filter(t => todaysTasks.map(tt => tt.id).includes(t.id))}
                onTasksChange={handleTasksChange}
                allTasks={tasks}
            />
          ) : (
            <p className="text-muted-foreground">No tienes tareas para hoy. ¡Disfruta tu día!</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
