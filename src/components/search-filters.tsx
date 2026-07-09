"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function SearchFilters() {
  return (
    <div className="rounded-lg border border-border bg-white p-4 shadow-panel">
      <div className="grid gap-3 md:grid-cols-[1.5fr_repeat(5,1fr)]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" aria-hidden="true" />
          <Input className="pl-9" placeholder="Search products, suppliers, categories" aria-label="Search marketplace" />
        </div>
        <FilterSelect placeholder="Category" values={["Electronics", "Food Supply", "Energy", "Construction"]} />
        <FilterSelect placeholder="Country" values={["China", "Malaysia", "India", "Turkey"]} />
        <FilterSelect placeholder="MOQ" values={["Under 250", "250-750", "750-1500", "1500+"]} />
        <FilterSelect placeholder="Price" values={["Under KES 1,000", "KES 1,000-10,000", "KES 10,000+"]} />
        <FilterSelect placeholder="Sort" values={["Closing soon", "Highest progress", "Lowest MOQ", "Newest"]} />
      </div>
    </div>
  );
}

function FilterSelect({ placeholder, values }: { placeholder: string; values: string[] }) {
  return (
    <Select>
      <SelectTrigger aria-label={placeholder}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {values.map((value) => (
          <SelectItem value={value} key={value}>
            {value}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
