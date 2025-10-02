"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Coffee } from "lucide-react";
import { cn } from "@/lib/utils";

const themes = [
    { value: 'light', label: 'Día', icon: Sun, activeClass: 'bg-background shadow-sm text-foreground' },
    { value: 'dark', label: 'Noche', icon: Moon, activeClass: 'bg-background shadow-sm text-foreground' },
    { value: 'relaxed', label: 'Relajado', icon: Coffee, activeClass: 'bg-primary text-primary-foreground' },
]

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
        <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted p-1 h-10 animate-pulse" />
    )
  }

  return (
    <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted p-1">
      {themes.map((t) => {
        const isActive = theme === t.value;
        const buttonClass = t.value === 'relaxed' && isActive ?
            'bg-primary text-primary-foreground' :
            isActive ? 'bg-background shadow-sm text-foreground' : 'hover:bg-background/50';

        return (
            <Button
            key={t.value}
            variant={isActive ? "default" : "ghost"}
            size="sm"
            onClick={() => setTheme(t.value)}
            className={cn(
                "justify-center text-sm",
                isActive && t.activeClass,
                !isActive && "hover:bg-background/50",
                isActive && t.value === 'relaxed' && t.activeClass,
            )}
            >
            <t.icon className="mr-2 h-4 w-4" />
            {t.label}
            </Button>
        )
      })}
    </div>
  );
}
