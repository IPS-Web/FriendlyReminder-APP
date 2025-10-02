"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";

const habits = [
  { title: "Meditar 10 minutos", category: "health" as const },
  { title: "Caminata de 30 minutos", category: "health" as const },
  { title: "Leer un capítulo de un libro", category: "health" as const },
  { title: "Escribir en un diario", category: "health" as const },
  { title: "Preparar un almuerzo saludable", category: "health" as const },
  { title: "Hacer estiramientos", category: "health" as const },
];

interface HealthyHabitsProps {
  onAddHabit: (habit: { title: string, category: 'health' }) => void;
}

export function HealthyHabits({ onAddHabit }: HealthyHabitsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 mt-4">
      {habits.map((habit, index) => (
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
