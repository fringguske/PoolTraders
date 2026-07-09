import { cn } from "@/lib/utils";

const widths = [
  "w-0",
  "w-[10%]",
  "w-[20%]",
  "w-[30%]",
  "w-[40%]",
  "w-[50%]",
  "w-[60%]",
  "w-[70%]",
  "w-[80%]",
  "w-[90%]",
  "w-full"
];

function widthClass(value: number) {
  const bucket = Math.max(0, Math.min(10, Math.round(value / 10)));
  return widths[bucket];
}

type ProgressMeterProps = {
  value: number;
  showValue?: boolean;
  className?: string;
};

export function ProgressMeter({ value, showValue = false, className }: ProgressMeterProps) {
  const normalized = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("space-y-1", className)}>
      <div className="h-2 overflow-hidden rounded-sm bg-slate-100" role="progressbar" aria-valuenow={normalized} aria-valuemin={0} aria-valuemax={100}>
        <div className={cn("h-full rounded-sm bg-accent", widthClass(normalized))} />
      </div>
      {showValue ? <p className="text-xs font-medium text-slate-600">{normalized}% funded</p> : null}
    </div>
  );
}
