import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Pagination() {
  return (
    <nav className="flex items-center justify-between border-t border-border pt-4" aria-label="Pagination">
      <p className="text-sm text-slate-500">Showing 1-9 of 42 group buys</p>
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm">
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        <Button variant="secondary" size="sm">
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </nav>
  );
}
