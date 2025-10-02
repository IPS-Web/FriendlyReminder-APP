"use client";

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Trash2, Edit, CalendarClock, ChevronsRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Task, TaskStatus } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { TaskForm } from './task-form';
import { Badge } from '@/components/ui/badge';
import { format, formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface TaskItemProps {
  task: Task;
  onDelete: (taskId: string) => void;
  onUpdate: (task: Task) => void;
  allTasks: Task[];
  onTasksChange: (newTasks: Task[]) => void;
}

const categoryColors: Record<Task['category'], string> = {
  personal: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
  work: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
  health: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
  other: 'bg-gray-100 text-gray-800 dark:bg-gray-700/50 dark:text-gray-300',
};

export function TaskItem({ task, onDelete, onUpdate, allTasks, onTasksChange }: TaskItemProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleStatusChange = (status: TaskStatus) => {
    onUpdate({ ...task, status });
  };
  
  const handleToggleComplete = () => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    const completedAt = newStatus === 'completed' ? new Date().toISOString() : undefined;
    onUpdate({ ...task, status: newStatus, completedAt });
  }

  return (
    <Card className={cn("transition-all", task.status === 'completed' && 'bg-muted/50')}>
      <CardContent className="p-4 flex items-center gap-4">
        <Checkbox
          id={`task-${task.id}`}
          checked={task.status === 'completed'}
          onCheckedChange={handleToggleComplete}
          aria-label="Mark task as complete"
        />
        <div className="flex-grow">
          <p className={cn("font-medium", task.status === 'completed' && 'line-through text-muted-foreground')}>{task.title}</p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1 flex-wrap">
            <Badge variant="secondary" className={cn(categoryColors[task.category])}>{task.category}</Badge>
            {task.dueDate ? (
              <span>Vence: {format(new Date(task.dueDate), "d MMM", { locale: es })}</span>
            ) : (
              task.createdAt && (
                <span className="capitalize">
                  Creada {formatDistanceToNow(new Date(task.createdAt), { locale: es, addSuffix: true })}
                </span>
              )
            )}
          </div>
        </div>
        
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DialogTrigger asChild>
                <DropdownMenuItem>
                  <Edit className="mr-2 h-4 w-4" />
                  Editar
                </DropdownMenuItem>
              </DialogTrigger>
              {task.status !== 'postponed' && (
                <DropdownMenuItem onClick={() => handleStatusChange('postponed')}>
                  <CalendarClock className="mr-2 h-4 w-4" />
                  Posponer
                </DropdownMenuItem>
              )}
              {task.status === 'postponed' && (
                <DropdownMenuItem onClick={() => handleStatusChange('pending')}>
                  <ChevronsRight className="mr-2 h-4 w-4" />
                  Marcar como pendiente
                </DropdownMenuItem>
              )}
              <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => onDelete(task.id)}>
                <Trash2 className="mr-2 h-4 w-4" />
                Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Editar Tarea</DialogTitle>
            </DialogHeader>
            <TaskForm
              taskToEdit={task}
              tasks={allTasks}
              onTasksChange={onTasksChange}
              onFormSubmit={() => setIsFormOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
