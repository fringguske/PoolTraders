import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, error, ...props }, ref) => {
  return (
    <div className="space-y-1">
      <input
        className={cn(
          "flex h-9 w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-text shadow-sm transition-colors duration-150 placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50",
          error && "border-red-500 focus:border-red-500 focus:ring-red-100",
          className
        )}
        ref={ref}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
});
Input.displayName = "Input";

export { Input };
