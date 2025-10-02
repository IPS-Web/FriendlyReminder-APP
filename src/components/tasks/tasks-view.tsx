"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TaskList } from './task-list';
import { TaskForm } from './task-form';
import type { Task } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { HealthyHabits } from './healthy-habits';
import { subDays, isAfter, isToday } from 'date-fns';

export function TasksView() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  const handleTasksChange = (newTasks: Task[]) => {
    setTasks(newTasks);
    if(isClient) {
      localStorage.setItem('tasks', JSON.stringify(newTasks));
    }
  };

  const addHabitAsTask = (habit: { title: string; category: 'health' }) => {
    const newTask: Task = {
      id: new Date().toISOString(),
      title: habit.title,
      category: habit.category,
      status: 'pending',
      createdAt: new Date().toISOString(),
      dueDate: new Date().toISOString(),
    };
    handleTasksChange([...tasks, newTask]);
  };

  if (!isClient) {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Skeleton className="h-10 w-40" />
                <Skeleton className="h-10 w-32" />
            </div>
            <Skeleton className="h-10 w-full" />
            <div className="space-y-3 mt-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
            </div>
        </div>
    )
  }
  
  const last7Days = subDays(new Date(), 7);
  const historicTasks = tasks.filter(task => 
    task.status === 'completed' && 
    task.completedAt && 
    isAfter(new Date(task.completedAt), last7Days)
  );

  const todaysAddedHabitTitles = tasks
    .filter(task => 
        task.category === 'health' && 
        task.dueDate && 
        isToday(new Date(task.dueDate))
    )
    .map(task => task.title);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Mis Tareas</h1>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Nueva Tarea
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nueva Tarea</DialogTitle>
            </DialogHeader>
            <TaskForm 
              tasks={tasks}
              onTasksChange={handleTasksChange}
              onFormSubmit={() => setIsFormOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="pending">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pending">Pendientes</TabsTrigger>
          <TabsTrigger value="proposals">Propuestas</TabsTrigger>
          <TabsTrigger value="completed">Completadas</TabsTrigger>
          <TabsTrigger value="historic">Historial</TabsTrigger>
        </TabsList>
        <TabsContent value="pending">
          <TaskList tasks={tasks} onTasksChange={handleTasksChange} filter="pending" allTasks={tasks} />
        </TabsContent>
        <TabsContent value="proposals">
          <HealthyHabits 
            onAddHabit={addHabitAsTask} 
            addedHabitTitles={todaysAddedHabitTitles}
          />
        </TabsContent>
        <TabsContent value="completed">
          <TaskList tasks={tasks} onTasksChange={handleTasksChange} filter="completed" allTasks={tasks} />
        </TabsContent>
        <TabsContent value="historic">
          <TaskList tasks={historicTasks} onTasksChange={handleTasksChange} allTasks={tasks}/>
        </TabsContent>
      </Tabs>
    </div>
  );
}
