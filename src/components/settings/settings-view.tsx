"use client";

import { useState, useEffect } from 'react';
import type { UserSettings } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SettingsForm } from './settings-form';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ThemeSwitcher } from './theme-switcher';
import { Separator } from '../ui/separator';

const defaultSettings: UserSettings = {
  weightKg: 70,
  notifications: { sound: true, vibration: true },
  silentHours: { enabled: false, start: '22:00', end: '08:00' }
};

export function SettingsView() {
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const storedSettings = localStorage.getItem('settings');
    if (storedSettings) {
      try {
        const parsedSettings = JSON.parse(storedSettings);
        // Quick validation to avoid breaking the app with old data
        if (parsedSettings.weightKg) {
            setSettings(parsedSettings);
        } else {
            localStorage.setItem('settings', JSON.stringify(defaultSettings));
        }
      } catch (error) {
        localStorage.setItem('settings', JSON.stringify(defaultSettings));
      }
    } else {
      localStorage.setItem('settings', JSON.stringify(defaultSettings));
    }
  }, []);

  const handleSettingsChange = (newSettings: UserSettings) => {
    setSettings(newSettings);
    localStorage.setItem('settings', JSON.stringify(newSettings));
  };
  
  const handleExport = () => {
    const tasks = localStorage.getItem('tasks') || '[]';
    const settings = localStorage.getItem('settings') || '{}';
    const hydrationLog = localStorage.getItem('hydration-log') || '[]';
    const theme = localStorage.getItem('theme') || 'system';
    
    const data = {
      tasks: JSON.parse(tasks),
      settings: JSON.parse(settings),
      hydrationLog: JSON.parse(hydrationLog),
      theme: theme
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `recordatoriospro_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  if (!isClient) {
    return (
        <div className="space-y-8">
            <Skeleton className="h-10 w-48" />
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-64" />
                    <Skeleton className="h-4 w-full mt-2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-40 w-full" />
                </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Ajustes</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Apariencia</CardTitle>
          <CardDescription>
            Elige el tema visual de la aplicación.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <ThemeSwitcher />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Perfil y Preferencias</CardTitle>
          <CardDescription>
            Personaliza la aplicación a tu gusto. Tu peso se usa para calcular tu meta de hidratación.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm settings={settings} onSettingsChange={handleSettingsChange} />
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Copia de seguridad</CardTitle>
            <CardDescription>Exporta tus datos para guardarlos o transferirlos.</CardDescription>
        </CardHeader>
        <CardContent>
            <Button onClick={handleExport}>Exportar datos</Button>
        </CardContent>
      </Card>
    </div>
  );
}
