"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Coffee } from "lucide-react";
import { cn } from "@/lib/utils";

const themes = [
    { value: 'light', label: 'Día', icon: Sun },
    { value: 'dark', label: 'Noche', icon: Moon },
    { value: 'relaxed', label: 'Relajado', icon: Coffee },
]

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted p-1">
      {themes.map((t) => (
        <Button
          key={t.value}
          variant={(theme === t.value || (theme === 'system' && t.value === 'light')) ? "default" : "ghost"}
          size="sm"
          onClick={() => setTheme(t.value)}
          className={cn(
            "justify-center text-sm",
            (theme === t.value || (theme === 'system' && t.value === 'light')) && "bg-background shadow-sm text-foreground",
          )}
        >
          <t.icon className="mr-2 h-4 w-4" />
          {t.label}
        </Button>
      ))}
    </div>
  );
}
