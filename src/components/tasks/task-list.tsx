import { TaskItem } from './task-item';
import type { Task, TaskStatus } from '@/lib/types';

interface TaskListProps {
  tasks: Task[];
  allTasks: Task[];
  onTasksChange: (newTasks: Task[]) => void;
  filter?: TaskStatus;
}

export function TaskList({ tasks, onTasksChange, filter, allTasks }: TaskListProps) {
  const tasksToDisplay = filter ? tasks.filter(task => task.status === filter) : tasks;

  if (tasksToDisplay.length === 0) {
    return <p className="text-center text-muted-foreground mt-8">No hay tareas para mostrar.</p>;
  }

  const handleDelete = (taskId: string) => {
    onTasksChange(allTasks.filter((t) => t.id !== taskId));
  };

  const handleUpdate = (updatedTask: Task) => {
    onTasksChange(allTasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  };
  
  return (
    <div className="space-y-3 mt-4">
      {tasksToDisplay.map(task => (
        <TaskItem key={task.id} task={task} onDelete={handleDelete} onUpdate={handleUpdate} allTasks={allTasks} onTasksChange={onTasksChange} />
      ))}
    </div>
  );
}
