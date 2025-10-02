"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { Task, TaskCategory } from '@/lib/types';

const taskSchema = z.object({
  title: z.string().min(1, 'El título es requerido'),
  category: z.enum(['personal', 'work', 'health', 'other']),
  dueDate: z.date().optional(),
});

interface TaskFormProps {
  taskToEdit?: Task;
  tasks: Task[];
  onTasksChange: (newTasks: Task[]) => void;
  onFormSubmit?: () => void;
}

export function TaskForm({ taskToEdit, tasks, onTasksChange, onFormSubmit }: TaskFormProps) {
  const form = useForm<z.infer<typeof taskSchema>>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: taskToEdit?.title || '',
      category: taskToEdit?.category || 'personal',
      dueDate: taskToEdit?.dueDate ? new Date(taskToEdit.dueDate) : undefined,
    },
  });

  function onSubmit(values: z.infer<typeof taskSchema>) {
    if (taskToEdit) {
      const updatedTask: Task = {
        ...taskToEdit,
        ...values,
        dueDate: values.dueDate?.toISOString(),
        category: values.category as TaskCategory,
      };
      const newTasks = tasks.map(t => (t.id === updatedTask.id ? updatedTask : t));
      onTasksChange(newTasks);
    } else {
      const newTask: Task = {
        id: new Date().toISOString(),
        status: 'pending',
        createdAt: new Date().toISOString(),
        ...values,
        dueDate: values.dueDate?.toISOString(),
        category: values.category as TaskCategory,
      };
      onTasksChange([...tasks, newTask]);
    }
    onFormSubmit?.();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Título</FormLabel>
              <FormControl>
                <Input placeholder="Ej: Comprar leche" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Categoría</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una categoría" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="personal">Personal</SelectItem>
                  <SelectItem value="work">Trabajo</SelectItem>
                  <SelectItem value="health">Salud</SelectItem>
                  <SelectItem value="other">Otros</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="dueDate"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Fecha de Vencimiento</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'w-full pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value ? (
                        format(field.value, 'PPP', { locale: es })
                      ) : (
                        <span>Elige una fecha</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                    initialFocus
                    locale={es}
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          {taskToEdit ? 'Guardar Cambios' : 'Crear Tarea'}
        </Button>
      </form>
    </Form>
  );
}
