import { Package } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Deal } from "@/lib/data";

const tones: Record<Deal["imageTone"], string> = {
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  green: "bg-green-50 text-green-700 border-green-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  slate: "bg-slate-100 text-slate-700 border-slate-200"
};

export function ProductImagePlaceholder({ tone, label }: { tone: Deal["imageTone"]; label: string }) {
  return (
    <div className={cn("flex aspect-[4/3] items-center justify-center rounded-md border", tones[tone])}>
      <div className="text-center">
        <Package className="mx-auto h-7 w-7" aria-hidden="true" />
        <p className="mt-2 text-xs font-medium">{label}</p>
      </div>
    </div>
  );
}
