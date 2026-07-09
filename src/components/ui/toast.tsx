import { CheckCircle2 } from "lucide-react";

export function ToastPreview() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-border bg-white p-3 shadow-panel">
      <CheckCircle2 className="mt-0.5 h-4 w-4 text-success" aria-hidden="true" />
      <div>
        <p className="text-sm font-medium text-text">Order reservation saved</p>
        <p className="text-xs text-slate-500">Payment escrow instructions were sent to your inbox.</p>
      </div>
    </div>
  );
}
