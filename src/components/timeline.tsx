import { CheckCircle2, Circle } from "lucide-react";

import { cn } from "@/lib/utils";

type TimelineItem = {
  title: string;
  description: string;
  complete?: boolean;
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="space-y-4">
      {items.map((item, index) => (
        <li key={item.title} className="flex gap-3">
          <div className="flex flex-col items-center">
            {item.complete ? (
              <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
            ) : (
              <Circle className="h-5 w-5 text-slate-300" aria-hidden="true" />
            )}
            {index < items.length - 1 ? <div className={cn("mt-1 h-full min-h-6 w-px", item.complete ? "bg-green-200" : "bg-border")} /> : null}
          </div>
          <div>
            <p className="text-sm font-medium text-text">{item.title}</p>
            <p className="mt-0.5 text-sm text-slate-500">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
