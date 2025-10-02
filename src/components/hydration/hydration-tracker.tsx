"use client";

import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Droplets, GlassWater } from 'lucide-react';
import type { HydrationLog } from '@/lib/types';
import { format } from 'date-fns';

interface HydrationTrackerProps {
  goal: number;
  current: number;
  log: HydrationLog[];
  onLogChange: (newLog: HydrationLog[]) => void;
}

export function HydrationTracker({ goal, current, log, onLogChange }: HydrationTrackerProps) {
  const progress = Math.min((current / goal) * 100, 100);

  const addWater = (amount: number) => {
    const todayString = format(new Date(), 'yyyy-MM-dd');
    const updatedLog = [...log];
    let todayLog = updatedLog.find(l => l.date === todayString);

    if (todayLog) {
      todayLog.consumedMl += amount;
    } else {
      todayLog = { date: todayString, consumedMl: amount };
      updatedLog.push(todayLog);
    }
    
    onLogChange(updatedLog);
  };
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center text-sm text-muted-foreground">
        <span>{current.toLocaleString()}ml</span>
        <span>{goal.toLocaleString()}ml</span>
      </div>
      <Progress value={progress} className="w-full h-3" />
      <div className="text-center text-lg font-medium">
        {Math.round(progress)}% completado
      </div>
      <div className="flex justify-center gap-4 pt-4">
        <Button variant="outline" size="lg" onClick={() => addWater(250)}>
          <GlassWater className="mr-2 h-5 w-5" /> 250ml
        </Button>
        <Button variant="outline" size="lg" onClick={() => addWater(500)}>
          <Droplets className="mr-2 h-5 w-5" /> 500ml
        </Button>
      </div>
    </div>
  );
}
