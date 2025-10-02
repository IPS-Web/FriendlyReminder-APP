"use client";

import { useMemo, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";

const allHabits = [
  { title: "Meditar 10 minutos", category: "health" as const },
  { title: "Caminata de 30 minutos", category: "health" as const },
  { title: "Leer un capítulo de un libro", category: "health" as const },
  { title: "Escribir en un diario", category: "health" as const },
  { title: "Preparar un almuerzo saludable", category: "health" as const },
  { title: "Hacer estiramientos", category: "health" as const },
  { title: "Beber un vaso de agua al despertar", category: "health" as const },
  { title: "Planificar tu día", category: "health" as const },
  { title: "Evitar pantallas 1h antes de dormir", category: "health" as const },
  { title: "Agradecer tres cosas del día", category: "health" as const },
];

interface HealthyHabitsProps {
  onAddHabit: (habit: { title: string, category: 'health' }) => void;
  addedHabitTitles: string[];
}

export function HealthyHabits({ onAddHabit, addedHabitTitles }: HealthyHabitsProps) {
  const [dailyHabits, setDailyHabits] = useState<typeof allHabits>([]);

  useEffect(() => {
    const getDailyHabits = () => {
      const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
      const shuffled = [...allHabits].sort((a, b) => {
          const hashA = (a.title.length + dayOfYear) % allHabits.length;
          const hashB = (b.title.length + dayOfYear) % allHabits.length;
          return hashA - hashB;
      });
      return shuffled.slice(0, 6);
    };
    setDailyHabits(getDailyHabits());
  }, []);

  const availableHabits = dailyHabits.filter(habit => !addedHabitTitles.includes(habit.title));

  if (availableHabits.length === 0) {
    return <p className="text-center text-muted-foreground mt-8">¡Genial! Ya has añadido todas las propuestas de hoy.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 mt-4">
      {availableHabits.map((habit, index) => (
        <Card key={index}>
          <CardHeader>
            <CardTitle className="text-lg">{habit.title}</CardTitle>
          </CardHeader>
          <CardFooter>
            <Button onClick={() => onAddHabit(habit)} size="sm" className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Añadir como Tarea
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
