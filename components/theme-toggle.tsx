"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        aria-label="Toggle theme"
        className={cn(
          "focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600",
          "dark:border-slate-800 dark:text-slate-300"
        )}
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      aria-label="Toggle theme"
      className={cn(
        "focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition",
        "dark:border-slate-800 dark:text-slate-300"
      )}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      type="button"
    >
      <span className="text-lg">{isDark ? "☾" : "☀"}</span>
    </button>
  );
}
