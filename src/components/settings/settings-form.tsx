"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import type { UserSettings } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const settingsSchema = z.object({
  name: z.string().max(50, 'El nombre no puede tener más de 50 caracteres.'),
  weightKg: z.coerce.number().min(20, 'El peso debe ser al menos 20kg').max(200, 'El peso no puede ser mayor a 200kg'),
  notifications: z.object({
    sound: z.boolean(),
    vibration: z.boolean(),
  }),
  silentHours: z.object({
    enabled: z.boolean(),
    start: z.string(),
    end: z.string(),
  }),
});

interface SettingsFormProps {
  settings: UserSettings;
  onSettingsChange: (newSettings: UserSettings) => void;
}

export function SettingsForm({ settings, onSettingsChange }: SettingsFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof settingsSchema>>({
    resolver: zodResolver(settingsSchema),
    values: settings,
  });

  function onSubmit(values: z.infer<typeof settingsSchema>) {
    onSettingsChange(values);
    toast({
      title: "Ajustes guardados",
      description: "Tus preferencias han sido actualizadas.",
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tu Nombre</FormLabel>
              <FormControl>
                <Input placeholder="¿Cómo te llamas?" {...field} />
              </FormControl>
              <FormDescription>
                Este nombre se usará para saludarte en la pantalla de inicio.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="weightKg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tu Peso (kg)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="70" {...field} />
              </FormControl>
              <FormDescription>
                Meta de hidratación diaria: {field.value * 35}ml.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Separator />
        <div>
          <h3 className="text-lg font-medium">Notificaciones</h3>
          <p className="text-sm text-muted-foreground">Controla cómo te notificamos.</p>
        </div>
        <FormField
          control={form.control}
          name="notifications.sound"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel>Sonido</FormLabel>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notifications.vibration"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel>Vibración</FormLabel>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />
        <Separator />
        <div>
          <h3 className="text-lg font-medium">Horas Silenciosas</h3>
          <p className="text-sm text-muted-foreground">No te molestaremos durante este tiempo.</p>
        </div>
        <FormField
          control={form.control}
          name="silentHours.enabled"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel>Activar horas silenciosas</FormLabel>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />
        {form.watch('silentHours.enabled') && (
            <div className="flex gap-4">
                <FormField
                control={form.control}
                name="silentHours.start"
                render={({ field }) => (
                    <FormItem className="flex-1">
                    <FormLabel>Desde</FormLabel>
                    <FormControl>
                        <Input type="time" {...field} />
                    </FormControl>
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="silentHours.end"
                render={({ field }) => (
                    <FormItem className="flex-1">
                    <FormLabel>Hasta</FormLabel>
                    <FormControl>
                        <Input type="time" {...field} />
                    </FormControl>
                    </FormItem>
                )}
                />
            </div>
        )}
        <Button type="submit">Guardar Cambios</Button>
      </form>
    </Form>
  );
}
