"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui";
import plan from "@/content/upskill.json";

export function UpskillClient() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const stored = localStorage.getItem("upskill-progress");
    if (stored) {
      setChecked(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("upskill-progress", JSON.stringify(checked));
  }, [checked]);

  return (
    <Card>
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Progress Tracker</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        Check off the weekly milestones. Progress is stored locally in your browser.
      </p>
      <div className="mt-4 space-y-3">
        {plan.map((item) => (
          <label key={item.week} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 dark:border-slate-700 dark:text-white"
              checked={checked[item.week] ?? false}
              onChange={(event) =>
                setChecked((prev) => ({
                  ...prev,
                  [item.week]: event.target.checked
                }))
              }
            />
            <span>
              {item.week}: {item.focus}
            </span>
          </label>
        ))}
      </div>
    </Card>
  );
}
