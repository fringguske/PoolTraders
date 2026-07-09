import Link from "next/link";

import { ProgressMeter } from "@/components/progress-meter";
import { StatusBadge } from "@/components/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Deal } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

export function DealsTable({ deals }: { deals: Deal[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead>Factory MOQ</TableHead>
          <TableHead>Current Joined</TableHead>
          <TableHead className="min-w-40">Progress</TableHead>
          <TableHead>Closing Date</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {deals.map((deal) => (
          <TableRow key={deal.id}>
            <TableCell>
              <Link href={`/products/${deal.id}`} className="font-medium text-text hover:text-accent">
                {deal.product}
              </Link>
              <p className="text-xs text-slate-500">{deal.country}</p>
            </TableCell>
            <TableCell>MOQ {formatNumber(deal.moq)}</TableCell>
            <TableCell>Joined {formatNumber(deal.joined)}</TableCell>
            <TableCell>
              <div className="flex items-center gap-3">
                <ProgressMeter value={deal.progress} className="min-w-28 flex-1" />
                <span className="w-9 text-right text-xs font-medium text-slate-600">{deal.progress}%</span>
              </div>
            </TableCell>
            <TableCell>{deal.closingDate}</TableCell>
            <TableCell>
              <StatusBadge status={deal.status} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
