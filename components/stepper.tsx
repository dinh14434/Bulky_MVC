import { cn } from "@/lib/utils";

export function Stepper({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-4">
      {steps.map((step, index) => (
        <li key={step} className="flex items-start gap-4">
          <div
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
              "border-slate-200 text-sm font-semibold text-slate-500",
              "dark:border-slate-800 dark:text-slate-300"
            )}
          >
            {index + 1}
          </div>
          <div className="pt-1 text-sm text-slate-700 dark:text-slate-200">{step}</div>
        </li>
      ))}
    </ol>
  );
}
